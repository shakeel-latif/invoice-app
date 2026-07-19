<?php

namespace App\Http\Controllers;

use App\Models\Invoice;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use PHPOpenSourceSaver\JWTAuth\Exceptions\JWTException;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;

class UserController extends ApiController
{
    public function __construct(protected Request $request)
    {
    }

    private function getMilliseconds(): string
    {
        $microtime = microtime();
        $comps = explode(' ', $microtime);

        return sprintf('%d%03d', $comps[1], $comps[0] * 1000);
    }

    private function setfileName(string $extension): string
    {
        return time().'_'.$this->getMilliseconds().'.'.$extension;
    }

    private function getExtension(string $mimeType): ?string
    {
        return [
            'image/jpeg' => 'jpeg',
            'image/jpg' => 'jpg',
            'image/png' => 'png',
            'image/gif' => 'gif',
            'image/bmp' => 'bmp',
            'image/tiff' => 'tiff',
        ][$mimeType] ?? null;
    }

    private function encrypt(string $email): string
    {
        $payload = base64_encode(json_encode([
            'email' => $email,
            'ts' => time(),
        ], JSON_THROW_ON_ERROR));
        $sig = hash_hmac('sha256', $payload, (string) config('app.key'));

        return $payload.'.'.$sig;
    }

    private function decrypt(string $email, string $token): ?int
    {
        $parts = explode('.', $token);
        if (count($parts) !== 2) {
            return null;
        }

        [$payload, $sig] = $parts;
        $expected = hash_hmac('sha256', $payload, (string) config('app.key'));
        if (! hash_equals($expected, $sig)) {
            return null;
        }

        $data = json_decode(base64_decode($payload, true) ?: '', true);
        if (! is_array($data) || ($data['email'] ?? null) !== $email || empty($data['ts'])) {
            return null;
        }

        return (int) $data['ts'];
    }

    public function login()
    {
        $this->validateInputs($this->request->all(), User::$loginRules);

        try {
            $credentials = $this->request->only('email', 'password');
            $customClaims = [];

            if ($this->request->get('remember') === 'true' || $this->request->boolean('remember')) {
                $customClaims = ['exp' => Carbon::now('UTC')->addWeeks(2)->getTimestamp()];
            }

            if (! User::where('email', $this->request->get('email'))->exists()) {
                $user = User::create([
                    'email' => $this->request->get('email'),
                    'password' => Hash::make($this->request->get('password')),
                    'confirm_token' => '',
                    'is_active' => 1,
                    'is_verified' => 0,
                ]);
                $credentials = [
                    'email' => $user->email,
                    'password' => $this->request->get('password'),
                ];
                $this->emailConfirmMail($user->email);
            }

            $token = $customClaims
                ? JWTAuth::claims($customClaims)->attempt($credentials)
                : JWTAuth::attempt($credentials);

            if (! $token) {
                return $this->errorMessage('wrongCredentials');
            }
        } catch (JWTException $e) {
            return $this->errorMessage('wrongCredentials');
        }

        return $this->responseData(compact('token'));
    }

    private function emailConfirmMail(string $email)
    {
        $user = User::where('email', $email)->first();
        if (! $user) {
            return $this->errorMessage('emailNotExist');
        }

        $token = $this->encrypt($email);
        $link = str_replace('/', '_', $token);
        $frontend = rtrim((string) env('FRONTEND_URL', 'http://127.0.0.1:8080'), '/');
        $verifyUrl = $frontend.'/#/auth/verify_password_token/'.$link;

        Mail::send('emails.confirmMail', [
            'name' => $user->name,
            'link' => $verifyUrl,
        ], function ($message) use ($email) {
            $message->to($email, 'Dear User')->subject('Verify Your Account');
        });

        $user->confirm_token = $token;
        $user->save();

        return $this->successMessage('confirmMailSent');
    }

    public function sendEmailConfirmMail()
    {
        return $this->emailConfirmMail(Auth::user()->email);
    }

    public function forgotPasswordRequest()
    {
        $this->validateInputs($this->request->all(), User::$forgetEmail);

        $user = User::where('email', $this->request->get('email'))->first();
        if (! $user) {
            return $this->errorMessage('emailNotExist');
        }

        $token = $this->encrypt($user->email);
        $link = str_replace('/', '_', $token);
        $frontend = rtrim((string) env('FRONTEND_URL', 'http://127.0.0.1:8080'), '/');
        $resetUrl = $frontend.'/#/auth/reset-password/'.$link;

        Mail::send('emails.passwordResetRequest', [
            'name' => $user->name,
            'link' => $resetUrl,
        ], function ($message) use ($user) {
            $message->to($user->email, 'Dear User')->subject('Reset Password Request');
        });

        $user->password_reset_token = $token;
        $user->save();

        return $this->successMessage('pwdResetEmailSend');
    }

    public function forgotPasswordTokenVerify(string $token)
    {
        $token = str_replace('_', '/', $token);
        $user = User::where('password_reset_token', $token)->first();

        if (! $user) {
            return $this->errorMessage('pwdResetTokenExpired');
        }

        $tokenTime = $this->decrypt($user->email, $user->password_reset_token);
        if ($tokenTime === null) {
            return $this->errorMessage('pwdResetTokenExpired');
        }

        $difference = (int) round(abs(time() - $tokenTime) / 60);
        if ($difference > (int) config('constants.RESET_PASSWORD_TOKEN_TIMEOUT')) {
            return $this->errorMessage('pwdResetTokenExpired');
        }

        return $this->successMessage('pwdResetTokenVerified');
    }

    public function resetPassword(string $token)
    {
        $this->validateInputs($this->request->all(), User::$passwordReset);

        $token = str_replace('_', '/', $token);
        $user = User::where('password_reset_token', $token)->first();
        if (! $user) {
            return $this->errorMessage('pwdResetTokenExpired');
        }

        $user->password = Hash::make($this->request->get('password'));
        $user->password_reset_token = null;
        $user->save();

        Mail::send('emails.passwordResetSuccess', [
            'name' => $user->name,
        ], function ($message) use ($user) {
            $message->to($user->email, 'Dear User')->subject('Reset Password Successfully');
        });

        return $this->successMessage('pwdUpdateSuccess');
    }

    public function edit()
    {
        DB::table('invoices')
            ->whereIn('ip_address', ['::1', '127.0.0.1'])
            ->update([
                'user_id' => auth()->id(),
                'ip_address' => 'done',
            ]);

        $invoiceTypes = Invoice::query()
            ->select('type', DB::raw('count(*) as total'))
            ->where('user_id', auth()->id())
            ->groupBy('type')
            ->pluck('total', 'type');

        return $this->responseData(array_merge([
            'type' => $invoiceTypes,
            'profile' => User::edit(auth()->id())->first()->toArray(),
        ]));
    }

    public function update()
    {
        $user = auth()->user();
        $data = $this->request->all();

        if ($this->request->hasFile('file') && $this->request->file('file')->isValid()) {
            $file = $this->request->file('file');
            $extension = $this->getExtension($file->getMimeType() ?: '');
            if ($extension) {
                $fileName = $this->setfileName($extension);
                $file->move(config('constants.WRITE_INVOICE_LOGO'), $fileName);
                $oldPic = config('constants.WRITE_INVOICE_LOGO').basename((string) $user->logo);
                $data['logo'] = config('constants.READ_INVOICE_LOGO').$fileName;
            }
        }

        unset($data['file'], $data['password'], $data['email']);
        $user->update($data);

        if (isset($oldPic) && is_file($oldPic)) {
            @unlink($oldPic);
        }

        return $this->successMessage('userProfileUpdated');
    }

    public function invoiceList(string $type)
    {
        $normalized = ucfirst(strtolower($type));

        return $this->responseData(
            Invoice::where([
                'type' => $normalized,
                'user_id' => auth()->id(),
            ])->latest()->get()
        );
    }

    public function deAuthenticate()
    {
        try {
            JWTAuth::invalidate(JWTAuth::getToken());
        } catch (JWTException $e) {
            // ignore invalid token on logout
        }

        return $this->successMessage('logout');
    }
}

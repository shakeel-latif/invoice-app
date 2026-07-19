<?php

namespace App\Http\Controllers;

use App\Models\Invoice;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Barryvdh\DomPDF\Facade\Pdf;
use PHPOpenSourceSaver\JWTAuth\Exceptions\JWTException;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;

class InvoiceController extends ApiController
{
    private $user = false;

    public function __construct(protected Request $request)
    {
        try {
            if ($token = JWTAuth::getToken()) {
                $this->user = JWTAuth::authenticate($token) ?: false;
            }
        } catch (JWTException $e) {
            $this->user = false;
        }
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

    public function index()
    {
        if ($this->user) {
            $invoices = Invoice::where('user_id', $this->user->id)->latest()->get();
        } else {
            $invoices = Invoice::where('ip_address', $this->request->ip())->latest()->get();
        }

        return $this->responseData($invoices);
    }

    public function store()
    {
        $data = $this->request->all();

        if (($data['docType'] ?? null) !== 'Quotation') {
            return $this->errorMessage('invoiceFirstCreateQuotation');
        }

        if ($this->request->hasFile('file') && $this->request->file('file')->isValid()) {
            $file = $this->request->file('file');
            $extension = $this->getExtension($file->getMimeType() ?: '');
            if ($extension) {
                $fileName = $this->setfileName($extension);
                $file->move(config('constants.WRITE_INVOICE_LOGO'), $fileName);
                $data['file'] = config('constants.READ_INVOICE_LOGO').$fileName;
            }
        }

        $invoice = new Invoice;
        $invoice->ip_address = $this->request->ip();
        $invoice->parent_id = 0;

        if ($this->user) {
            $invoice->ip_address = 'done';
            $invoice->user_id = $this->user->id;
        }

        $invoice->invoice_data = $data;
        $invoice->type = $data['docType'];

        if ($invoice->save()) {
            return $this->responseData($invoice->id);
        }

        return $this->errorMessage('operationFailed');
    }

    public function edit($id)
    {
        $invoice = Invoice::find($id);

        if (! $invoice) {
            return $this->errorMessage('InvoiceNotFound');
        }

        return $this->responseData($invoice->invoice_data);
    }

    public function update($id)
    {
        $invoice = Invoice::where('id', $id)->first();

        if (! $invoice) {
            return $this->errorMessage('InvoiceNotFound');
        }

        $data = $this->request->all();

        if (($data['docType'] ?? null) === 'Quotation' && $invoice->type !== 'Quotation') {
            return $this->errorMessage('invoiceFirstCreateQuotation');
        }

        if (($data['docType'] ?? null) === 'Receipt') {
            if ($invoice->type === 'Quotation') {
                $invoice = new Invoice;
                $invoice->type = 'Receipt';
                $invoice->parent_id = $id;
                $invoice->ip_address = $this->user ? 'done' : $this->request->ip();
                $invoice->user_id = $this->user ? $this->user->id : null;
            } elseif ($invoice->type === 'Receipt' && Invoice::find($invoice->parent_id)) {
                // update existing receipt
            } else {
                return $this->errorMessage('invoiceFirstQuotation');
            }
        } elseif (($data['docType'] ?? null) === 'Invoice') {
            if ($invoice->type === 'Receipt') {
                $invoice = new Invoice;
                $invoice->type = 'Invoice';
                $invoice->parent_id = $id;
                $invoice->ip_address = $this->user ? 'done' : $this->request->ip();
                $invoice->user_id = $this->user ? $this->user->id : null;
            } elseif ($invoice->type === 'Invoice' && Invoice::find($invoice->parent_id)) {
                // update existing invoice
            } else {
                return $this->errorMessage('invoiceFirstReceipt');
            }
        }

        if ($this->request->hasFile('file') && $this->request->file('file')->isValid()) {
            $file = $this->request->file('file');
            $extension = $this->getExtension($file->getMimeType() ?: '');
            if ($extension) {
                $fileName = $this->setfileName($extension);
                $file->move(config('constants.WRITE_INVOICE_LOGO'), $fileName);
                $oldPic = config('constants.WRITE_INVOICE_LOGO').basename((string) ($invoice->invoice_data->file ?? ''));
                $data['file'] = config('constants.READ_INVOICE_LOGO').$fileName;
            }
        }

        $invoice->invoice_data = $data;

        if ($invoice->save()) {
            if (isset($oldPic) && is_file($oldPic)) {
                @unlink($oldPic);
            }

            return $this->responseData($invoice->id);
        }

        return $this->errorMessage('operationFailed');
    }

    public function delete($id)
    {
        $invoice = Invoice::where('id', $id)->first();

        if (! $invoice) {
            return $this->errorMessage('InvoiceNotFound');
        }

        $invoice->delete();

        return $this->successMessage('InvoiceDeletedSuccess');
    }

    public function download()
    {
        $payload = json_decode((string) $this->request->get('invioce-data'));
        $invoice = $payload->invoice ?? null;

        if (! $invoice) {
            return $this->errorMessage('InvoiceNotFound');
        }

        $invoice = $this->applyUserDefaults($invoice);

        return Pdf::loadView('invoice', ['invoice' => $invoice])->download('invoice.pdf');
    }

    public function email()
    {
        $invoice = json_decode(json_encode($this->request->all()));
        $invoice = $this->applyUserDefaults($invoice);
        $pdf = Pdf::loadView('invoice', ['invoice' => $invoice]);

        $emailData = [
            'to' => $invoice->to_mail,
            'to_name' => $invoice->billTo ?? 'Customer',
            'from_mail' => $invoice->from_mail ?? config('mail.from.address'),
            'from' => $invoice->from ?? config('mail.from.name'),
        ];

        Mail::send('emails.invoice', [
            'name' => $invoice->billTo ?? 'Customer',
            'message_mail' => $invoice->message_mail ?? '',
        ], function ($message) use ($emailData, $pdf) {
            $message->to($emailData['to'], $emailData['to_name'])
                ->from($emailData['from_mail'], $emailData['from'])
                ->subject('Invoice Mail')
                ->attachData($pdf->output(), 'invoice.pdf');
        });

        return $this->successMessage('EmailSent');
    }

    private function applyUserDefaults(object $invoice): object
    {
        if (! $this->user) {
            return $invoice;
        }

        if (! empty($this->user->logo)) {
            $invoice->logo = $this->user->logo;
        }
        if (! empty($this->user->business_name)) {
            $invoice->from = $this->user->business_name;
        }
        if (! empty($this->user->phone)) {
            $invoice->phone = $this->user->phone;
        }
        if (! empty($this->user->address)) {
            $invoice->address = $this->user->address;
        }
        if (! empty($this->user->footer)) {
            $invoice->notes = $this->user->footer;
        }
        if (! empty($this->user->terms_conditions)) {
            $invoice->terms = $this->user->terms_conditions;
        }

        return $invoice;
    }
}

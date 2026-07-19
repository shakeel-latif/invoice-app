<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use PHPOpenSourceSaver\JWTAuth\Exceptions\JWTException;
use PHPOpenSourceSaver\JWTAuth\Exceptions\TokenExpiredException;
use PHPOpenSourceSaver\JWTAuth\Exceptions\TokenInvalidException;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;
use Symfony\Component\HttpFoundation\Response;

class AuthJWT
{
    public function handle(Request $request, Closure $next): Response
    {
        try {
            if (! $token = JWTAuth::getToken()) {
                return response()->json([
                    'status' => 'fail',
                    'type' => 'auth',
                    'errorMessage' => trans('api.tokenNotProvided'),
                ], 400);
            }

            $user = JWTAuth::authenticate($token);
        } catch (TokenInvalidException $e) {
            return response()->json([
                'status' => 'fail',
                'type' => 'auth',
                'errorMessage' => trans('api.tokenInvalid'),
            ], 401);
        } catch (TokenExpiredException $e) {
            return response()->json([
                'status' => 'fail',
                'type' => 'auth',
                'errorMessage' => trans('api.tokenExpired'),
            ], 400);
        } catch (JWTException $e) {
            return response()->json([
                'status' => 'fail',
                'type' => 'auth',
                'errorMessage' => trans('api.someProblem'),
            ], 500);
        }

        if (! $user) {
            return response()->json([
                'status' => 'fail',
                'type' => 'auth',
                'errorMessage' => trans('api.userNotFound'),
            ], 404);
        }

        return $next($request);
    }
}

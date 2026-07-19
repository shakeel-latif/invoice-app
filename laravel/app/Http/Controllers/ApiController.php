<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;

class ApiController extends Controller
{
    protected function validateInputs(array $inputs, array $rules): void
    {
        $validator = Validator::make($inputs, $rules);
        if ($validator->fails()) {
            abort(response()->json([
                'status' => 'fail',
                'errorMessage' => trans('api.errorMessage'),
                'responseData' => $validator->errors()->toArray(),
            ]));
        }
    }

    protected function errorMessage(string $msg): JsonResponse
    {
        return response()->json([
            'status' => 'fail',
            'errorMessage' => trans("api.$msg"),
        ]);
    }

    protected function successMessage(string $msg): JsonResponse
    {
        return response()->json([
            'status' => 'success',
            'successMessage' => trans("api.$msg"),
        ]);
    }

    protected function responseData(mixed $data): JsonResponse
    {
        return response()->json([
            'status' => 'success',
            'responseData' => $data,
        ]);
    }
}

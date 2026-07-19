<?php

$scheme = ((!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (@$_SERVER['SERVER_PORT'] == 443))
    ? 'https://'
    : 'http://';

$host = $_SERVER['HTTP_HOST'] ?? '127.0.0.1:8000';
$readBase = rtrim(env('APP_URL', $scheme.$host), '/').'/uploaded_files';

return [
    'WRITE_PROFILE_PICS' => base_path('uploaded_files/profile_pics').'/',
    'READ_PROFILE_PICS' => $readBase.'/profile_pics/',

    'WRITE_INVOICE_LOGO' => base_path('uploaded_files/invoice_logos').'/',
    'READ_INVOICE_LOGO' => $readBase.'/invoice_logos/',

    'EMAIL_CONFIRMATION_TIMEOUT' => 300,
    'RESET_PASSWORD_TOKEN_TIMEOUT' => 300,
];

InvoiceApp.constant('API_RESOURCES', (function(){

    var ApiEndPath = "http://127.0.0.1:8000/api/";

    if ( window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" )
    {
        ApiEndPath = "http://127.0.0.1:8000/api/";
    }
    
    return {
        POST_REQUEST: 'post',
        GET_REQUEST: 'get',
        DELETE_REQUEST: 'delete',
        PUT_REQUEST: 'update',
        JSON_REQUEST_DATA: 'json',
        URL_ENCODED_REQUEST: 'urlencoded',

        SERVER_ERROR: ["Something Went wrong on Server Side, Please try again later!"],

        USER_LOGIN: ApiEndPath + 'auth/login',
        USER_FORGET_PASSWORD: ApiEndPath + 'auth/forgot-password-request',
        USER_PASSWORD_TOKEN_VERIFY: ApiEndPath + 'auth/forgot-password-token-verify/',
        USER_RESET_PASSWORD: ApiEndPath + 'auth/reset-password/',
        USER_VERIFY_ACCOUNT: ApiEndPath + 'auth/verifyAccount',
        EDIT_PROFILE: ApiEndPath + 'auth/profile/edit',
        UPDATE_PROFILE: ApiEndPath + 'auth/profile/update',
        INVOICE_LIST_BY_TYPE: ApiEndPath + 'auth/profile/invoice-list/',
        LOGOUT: ApiEndPath + 'auth/logout',
        SAVE_INVOICE: ApiEndPath + 'invoice/save',
        EDIT_INVOICE: ApiEndPath + 'invoice/edit/',
        UPDATE_INVOICE: ApiEndPath + 'invoice/update/',
        DELETE_INVOICE: ApiEndPath + 'invoice/delete/',
        INVOICE_LIST: ApiEndPath + 'invoice/list',
        DOWNLOAD_INVOICE: ApiEndPath + 'invoice/download',
        EMAIL_INVOICE: ApiEndPath + 'invoice/email'
    };

})());

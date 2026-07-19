InvoiceApp = angular.module("InvoiceApp", [
                                    "ngFileUpload",
                                    "ngSanitize",
                                    "ngCookies",
                                    "ui.router", 
                                    "ui.bootstrap"
								]); 

//Init global settings and run the app
InvoiceApp.run(["$rootScope", "$state", 'ManageRoutes', function($rootScope, $state, MR) {
    //State to be accessed from view
    $rootScope.$state = $state;
    //routes specifics 
    $rootScope.$on('$stateChangeStart', function(event, toState, toParams, fromState, fromParams){ 
        MR.manageStates(event, toState, toParams, fromState, fromParams);
    });
}]);

//Setup Rounting For All Pages...
InvoiceApp.config(['$stateProvider', '$urlRouterProvider', function($stateProvider, $urlRouterProvider) {

    // Default to invoice creator (was /home, which had no template → stuck on "loading...")
    $urlRouterProvider.otherwise("/");

    $stateProvider
        .state('home', {
            url: '/home',
            controller: ['$state', function($state) {
                $state.go('invoice-create');
            }]
        })
        .state('auth', {
            url: "/auth",
            template: "<ui-view></ui-view>",
            abstract: true
        })
        .state('auth.login', {
            url: "/login",
            templateUrl: 'views/login.html',
            data: {pageTitle: 'Login Page'},
            controller: "AuthController"
        })
        .state('auth.forget-password', {
            url: "/forget-password",
            templateUrl: 'views/forget_password.html',
            data: {pageTitle: 'Forget Password'},
            controller: "AuthController"
        })
        .state('auth.verify_password_token', {
            url: "/verify_password_token/:token",
            controller: "TokenVerifyController",
            resolve: {
                Verified: ['ServerRequest', 'API_RESOURCES', '$stateParams', function(SR, AR, SP){
                    return SR.makeServerRequest(AR.GET_REQUEST, undefined, AR.USER_PASSWORD_TOKEN_VERIFY + SP.token);
                }]
            }
        })
        .state('auth.reset-password', {
            url: "/reset-password/:token",
            templateUrl: 'views/reset_password.html',
            data: {pageTitle: 'Reset Password'},
            controller: "ResetPasswordController"
        })
        .state('profile', {
            url: "/profile",
            templateUrl: 'views/profile.html',
            data: {pageTitle: 'User Profile'},
            controller: "ProfileController",
             resolve: {
                Profile: ['ServerRequest', 'API_RESOURCES', function(SR, AR){
                    return SR.makeServerRequest(AR.GET_REQUEST, undefined, AR.EDIT_PROFILE);
                }]
            }
        })
        .state('invoice-list-type', {
            url: "/invoice-list/:type",
            templateUrl: 'views/profile-invoice-list.html',
            data: {pageTitle: 'User Invoice List'},
            controller: "InvoiceList",
             resolve: {
                InvoiceList: ['ServerRequest', 'API_RESOURCES', '$stateParams', function(SR, AR, SP){
                    return SR.makeServerRequest(AR.GET_REQUEST, undefined, AR.INVOICE_LIST_BY_TYPE + SP.type);
                }]
            }
        })
        .state('invoice-create', {
            url: "/",
            templateUrl: 'views/invoice.html',
            data: {pageTitle: 'User Dashboard'},
            controller: "Dashboard",
            resolve: { Invoice: function(){ return undefined; } }
        })
        .state('invoice-edit', {
            url: "/invoice/:id",
            templateUrl: 'views/invoice.html',
            data: {pageTitle: 'Edit Invoice'},
            controller: "Dashboard",
            resolve: {
                Invoice: ['ServerRequest', 'API_RESOURCES', '$stateParams', function(SR, AR, SP){
                    return SR.makeServerRequest(AR.GET_REQUEST, undefined, AR.EDIT_INVOICE + SP.id);
                }]
            }
        })
        .state('invoice-download', {
            url: "/download-success",
            data: {pageTitle: 'Invoice Downloaded'},
            template: '<div class="app-page"><div class="app-panel download-ok">' +
                '<h2>Invoice downloaded</h2>' +
                '<p>Your PDF should have started downloading.</p>' +
                '<a class="btn btn-primary" ui-sref="invoice-create">Create New Invoice</a> ' +
                '<a class="btn btn-default" ui-sref="invoice-list">View Invoices</a>' +
            '</div></div>'
        })
        .state('invoice-list', {
            url: "/invoice-list",
            templateUrl: 'views/invoice-list.html',
            data: {pageTitle: 'Invoice List'},
            controller: "InvoiceList",
            resolve: {
                InvoiceList: ['ServerRequest', 'API_RESOURCES', function(SR, AR){
                    return SR.makeServerRequest(AR.GET_REQUEST, undefined, AR.INVOICE_LIST);
                }]
            }
        });    
}]);
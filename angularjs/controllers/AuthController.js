InvoiceApp.controller('TokenVerifyController', ['$scope', 'HelperService', '$state', 'Verified', '$uibModal', function(scope, HS, state, V, $uibModal) {

    scope.token_message = null;

    var modalInstance = null;
    
    scope.cancel = function () {
        modalInstance.dismiss('cancel');
    };

    if ( V && V.status == 200 && V.data.status == "success" )
    {
        modalInstance = $uibModal.open({
            templateUrl: 'views/Modals/reset_password.html',
            scope: scope,
            backdrop: false
        });
        // state.go('auth.reset-password', {token: state.params.token});
    }
    else
    {
        scope.token_message = HS.serverSideErrors(V.data)[0];
        
        modalInstance = $uibModal.open({
            templateUrl: 'views/Modals/verify_token_error.html',
            scope: scope,
            backdrop: false
        });

        // console.log("scope.token_message", scope.token_message, V);
    }

}]);

InvoiceApp.controller('ResetPasswordController', ['$scope', 'ServerRequest', 'API_RESOURCES', 'HelperService', '$state', '$timeout', 'SessionService', function(scope, SR, AR, HS, state, $timeout, SS) {

    scope.resetPassword = function(resetPwdInInfo, isValid){

        console.log('resetPwdInInfo:', resetPwdInInfo, isValid);

        if ( isValid )
        {
            scope.serverErrors = '';
            scope.successMsg = '';

            SR.makeServerRequest(AR.PUT_REQUEST, AR.URL_ENCODED_REQUEST, AR.USER_RESET_PASSWORD + state.params.token, resetPwdInInfo)
            .success(function(ServerResponse, status){

                if ( status == 200 &&  ServerResponse.status == 'success' )
                {
                    scope.successMsg = ServerResponse.successMessage;

                    $timeout(function(){
                        SS.loginPage(state);
                    }, 3000);
                }
                else
                {
                    scope.serverErrors = HS.serverSideErrors(ServerResponse);
                }

                console.log('responseData', ServerResponse);
            })
            .error(function(error, status){
                
                if ( status == 500 )
                {
                    scope.serverErrors = AR.SERVER_ERROR;
                }
            }); 
        }
    }
}]);

InvoiceApp.controller('AuthController', ['$scope', '$rootScope', 'ServerRequest', 'API_RESOURCES', 'HelperService', 'SessionService', 'FlashService', '$state', '$uibModal', '$location', function(scope, $rootScope, SR, AR, HS, SS, FS, state, $uibModal, $location) {

    var modalInstance = null;

    scope.login = function () {

        //first close any open modal...
        if (modalInstance)
            modalInstance.close();

        scope.serverErrors = '';
        scope.successMsg = '';

        modalInstance = $uibModal.open({
            templateUrl: 'views/Modals/login.html',
            scope: scope
        });
    };

    scope.forget_password = function(msg = null) {
        
        //first close any open modal...
        if (modalInstance)
            modalInstance.close();

        scope.serverErrors = '';
        scope.successMsg = '';

        console.log('here comes flow');

        modalInstance = $uibModal.open({
            templateUrl: 'views/Modals/forget_Password.html',
            scope: scope
        });
    };

    scope.cancel = function () {
        modalInstance.dismiss('cancel');
    };

    //get flash message...
    scope.login_error = FS.getMessage('loginFailed');

	scope.loginForm = function(loginInfo, isValid){

		console.log('loginInfo:', loginInfo, isValid);

		if ( isValid )
		{
			SR.makeServerRequest(AR.POST_REQUEST, AR.URL_ENCODED_REQUEST, AR.USER_LOGIN, loginInfo)
            .success(function(ServerResponse, status){

                if ( status == 200 &&  ServerResponse.status == 'success' )
                {
                    //save the token in cookie...               
                    SS.setToken(ServerResponse.responseData.token);
                    if (loginInfo.remember) {
                        SS.setRememberMeFlag();
                    }
                    $rootScope.$broadcast('auth:changed');
                    if (modalInstance) {
                        modalInstance.close();
                    }
                    state.go('invoice-create');
                }
                else
                {
                    scope.serverErrors = HS.serverSideErrors(ServerResponse);
                }

                console.log('responseData', ServerResponse);
            })
            .error(function(error, status){
            	
                if ( status == 500 )
                {
                    scope.serverErrors = AR.SERVER_ERROR;
                }
            }); 
		}
	}

    scope.logout = function(){
        SR.makeServerRequest(AR.DELETE_REQUEST, undefined, AR.LOGOUT)
        .finally(function(){
            SS.clearUserSession();
            $rootScope.$broadcast('auth:changed');
            state.go('invoice-create');
        });
    }

    scope.forgetPassword = function(forgetPwdInInfo, isValid){

        // console.log('forgetPwdInInfo:', forgetPwdInInfo, isValid);

        if ( isValid )
        {
            SR.makeServerRequest(AR.POST_REQUEST, AR.URL_ENCODED_REQUEST, AR.USER_FORGET_PASSWORD, forgetPwdInInfo)
            .success(function(ServerResponse, status){

                scope.serverErrors = '';
                scope.successMsg = '';

                if ( status == 200 &&  ServerResponse.status == 'success' )
                {
                    scope.successMsg = ServerResponse.successMessage;
                }
                else
                {
                    scope.serverErrors = HS.serverSideErrors(ServerResponse);
                }

                console.log('responseData', ServerResponse);
            })
            .error(function(error, status){
                
                if ( status == 500 )
                {
                    scope.serverErrors = AR.SERVER_ERROR;
                }
            }); 
        }
    }
}]);

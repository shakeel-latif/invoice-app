InvoiceApp.controller('ProfileInvoiceListingController', ['$scope', 'HelperService', 'API_RESOURCES', 'ServerRequest', '$state', 'Invoice', function(scope, HS, AR, SR, state, IL) {

    if ( IL && IL.status == 200 && IL.data.status == "success" )
    {
        scope.List = IL.data.responseData;
    }
}]);

InvoiceApp.controller('ProfileController', ['$scope', 'HelperService', 'API_RESOURCES', 'ServerRequest', '$state', 'Upload', 'Profile', function(scope, HS, AR, SR, state, U, PF) {

	console.log('profile edit: ', PF);

	//purpose of edit profile auto fill form...
	if ( PF && PF.status == 200 && PF.data.status == "success" )
    {
    	scope.formData = PF.data.responseData.profile || {};
        scope.invoice = PF.data.responseData.type || {};
        // avoid showing literal "null" in inputs
        ['business_name', 'address', 'phone', 'footer', 'terms_conditions', 'file'].forEach(function(key) {
            if (scope.formData[key] === null || scope.formData[key] === 'null') {
                scope.formData[key] = '';
            }
        });
    } else {
        scope.formData = {};
        scope.invoice = {};
    }

    // scope.$watch('formData.file', function(newValue){
    //     console.log('formData.file: ', newValue);
    //     if ( newValue != null && angular.isObject(newValue) )
    //     {
    //         var reader = new FileReader;
    //         reader.readAsDataURL(newValue);
    //         reader.onload = function(e){
    //             scope.formData.logo = e.target.result;
    //         }
    //     }
    // });

	scope.updateProfile = function(isValid, profileInfo) {
		console.log('profileInfo: ', isValid, profileInfo);

		if ( isValid )
		{
			scope.serverErrors = '';
            scope.successMsg = '';
            U.upload({
                url: AR.UPDATE_PROFILE,
                data: profileInfo
            })
            // SR.makeServerRequest(AR.PUT_REQUEST, AR.URL_ENCODED_REQUEST, AR.UPDATE_PROFILE, profileInfo)
            .success(function(ServerResponse, status){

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
InvoiceApp.directive('phoneNumber', function() {
    return {
        require: 'ngModel',
        link: function(scope, elm, attrs, ctrl) {
        	elm.intlTelInput({
        		allowDropdown: true,
        		separateDialCode: true,
        		utilsScript: 'assets/js/intl-tel-input/js/utils.js',
        		preferredCountries: ['pk', 'us']
        	});
        	
        	ctrl.$setValidity('p', true);
			ctrl.$setTouched();

        	elm.on('input', function(){
        		if ( elm.val() )
        		{
        			ctrl.$setValidity('p', elm.intlTelInput("isValidNumber"));
        		}
        	});
    	}
	};
});
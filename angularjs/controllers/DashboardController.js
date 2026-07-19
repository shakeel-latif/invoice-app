InvoiceApp.controller('BaseController', ['$rootScope', '$scope', 'ServerRequest', 'API_RESOURCES', 'SessionService', 'Common', function($rootScope, scope, SR, AR, SS, C) {

    function refreshLogin() {
        scope.login = SS.getLoginStatus();
        $rootScope.login = scope.login;
    }

    refreshLogin();

    scope.$on('$stateChangeSuccess', refreshLogin);
    $rootScope.$on('auth:changed', refreshLogin);

}]);

InvoiceApp.controller('Dashboard', ['$scope', 'ServerRequest', 'API_RESOURCES', 'HelperService', 'SessionService', 'Common', 'Upload', '$uibModal', 'Invoice', '$state', '$location',  function(scope, SR, AR, HS, SS, C, U, M, I, S, L) {

    scope.isLogoUrl = function(file) {
        return angular.isString(file) && /^https?:\/\//i.test(file);
    };

    scope.types = ['Quotation', 'Invoice', 'Receipt'];
    scope.options = {
        // Disable weekend selection
        dateDisabled: function(data){
            var date = data.date;
            var mode = data.mode;
            return mode === 'day' && (date.getDay() === 0 || date.getDay() === 6);
        },
        // minDate: new Date(),
        showWeeks: false
    };

    scope.date = new Date();
    scope.datepicker = false;

    scope.dueDate = new Date();
    scope.dueDatePicker = false;

    scope.itemAmount = [];
    
    scope.addTaxVar = false;
    scope.addShippingVar = false;
    scope.addDiscountVar = false;

    scope.invoiceOBJ = {
        docType: scope.types[0],
        number: '', 
        from: '',
        billTo: '', 
        date: '',
        dueDate: '',
        balance: 0,
        logo: '',
        subTotal: 0,
        discount: 0,
        discountType : 'percent',
        tax: 0,
        taxType: 'percent',
        shipping: 0,
        total: 0,
        amountPaid: 0,
        items: [{
            quantity: 1,
            description: '',
            unitCost: 0,
            amount: 0
        }],
        notes: '',
        terms: '',
        //keys...
        title: 'Invoice',
        billKey: 'Bill To',
        fromKey: 'From',
        dateKey: 'Date',
        dueDateKey: 'Due Date',
        balanceKey: "Balance",
        itemDescription: 'Description',
        itemQuantity: 'Quantity',
        itemRate: 'Rate',
        itemAmount: 'Amount',
        shippingKey: 'Shipping',
        taxKey: 'Tax',
        discountKey: 'Discounts',
        subTotalKey: 'Subtotal',
        amountPaidKey: 'Amount Paid',
        totalKey: 'Total',
        notesKey: 'Notes',
        termsKey: 'Terms'
    };

    scope.calculate = function(){
        var total = 0;
        angular.forEach(scope.invoiceOBJ.items, function(item) {
            var qty = item.quantity, rate = parseFloat(item.unitCost);
            item.amount = qty * rate, isNaN(item.amount) && (item.amount = 0), total += item.amount
        });
        scope.invoiceOBJ.subTotal = total;
        
        var discount = parseFloat(scope.invoiceOBJ.discount);
        isNaN(discount) && (discount = 0), "percent" == scope.invoiceOBJ.discountType ? discount = total * discount / 100 : scope.invoiceOBJ.discount && "0" !== scope.invoiceOBJ.discount || (discount = 0);

        var tax = parseFloat(scope.invoiceOBJ.tax);
        isNaN(tax) && (tax = 0), "percent" == scope.invoiceOBJ.taxType ? tax = (total - discount) * tax / 100 : scope.invoiceOBJ.tax && "0" !== scope.invoiceOBJ.tax || (tax = 0);
        
        var shipping = parseFloat(scope.invoiceOBJ.shipping);
        isNaN(shipping) && (shipping = 0), total = parseFloat(total) - parseFloat(discount) + parseFloat(tax) + parseFloat(shipping), scope.invoiceOBJ.total = parseFloat(total);

        var amountPaid = parseFloat(scope.invoiceOBJ.amountPaid);
        isNaN(amountPaid) && (amountPaid = 0);

        var balance = scope.invoiceOBJ.total - parseFloat(amountPaid);
        scope.invoiceOBJ.balance = parseFloat(balance);
    }

    if ( I && I.status == 200 && I.data.status == "success" )
    {
        scope.page = "edit";
        scope.invoiceOBJ = I.data.responseData;

        if ( scope.invoiceOBJ.file == '' )
            delete scope.invoiceOBJ.file;

        // old uploads used /invoice/laravel/... — remap to current API host when possible
        if (angular.isString(scope.invoiceOBJ.file) && scope.invoiceOBJ.file.indexOf('/uploaded_files/') !== -1) {
            var path = scope.invoiceOBJ.file.split('/uploaded_files/')[1];
            if (path) {
                scope.invoiceOBJ.file = 'http://127.0.0.1:8000/uploaded_files/' + path;
            }
        }

        if ( scope.invoiceOBJ.date1 )
            scope.invoiceOBJ.date = new Date(scope.invoiceOBJ.date1);

        if ( scope.invoiceOBJ.dueDate1 )
            scope.invoiceOBJ.dueDate = new Date(scope.invoiceOBJ.dueDate1);

        if ( scope.invoiceOBJ.shipping > 0 )
            scope.addShippingVar = true;

        if ( scope.invoiceOBJ.tax > 0 )
            scope.addTaxVar = true;

        if ( scope.invoiceOBJ.discount > 0 )
            scope.addDiscountVar = true;
        
        // console.log('Invoice: ', scope.invoiceOBJ, S.params.id);
    }

    scope.$watch('invoiceOBJ.file', function(newValue){
        console.log('invoiceOBJ.file: ', newValue);
        if ( newValue != null && angular.isObject(newValue) )
        {
            var reader = new FileReader;
            reader.readAsDataURL(newValue);
            reader.onload = function(e){
                scope.invoiceOBJ.logo = e.target.result;
            }
        }
    });

    scope.$watchCollection('itemAmount', function(newValue, oldValue){
        // scope.invoiceOBJ.balance = scope.invoiceOBJ.subTotal = scope.invoiceOBJ.total = newValue.reduce(function(a, b) { return a + b; }, 0);
        scope.calculate();
    });

    scope.$watch('invoiceOBJ.taxType', function(newValue, oldValue){
        scope.calculate();
    });

    scope.$watch('invoiceOBJ.tax', function(newValue, oldValue){
        scope.calculate();
    });

    scope.$watch('invoiceOBJ.discountType', function(newValue, oldValue){
        scope.calculate();
    });

    scope.$watch('invoiceOBJ.discount', function(newValue, oldValue){
        scope.calculate();
    });

    scope.$watch('invoiceOBJ.shipping', function(newValue, oldValue){
        scope.calculate();
    });
        
    scope.$watch('invoiceOBJ.amountPaid', function(newValue, oldValue){
        scope.calculate();
    });
    
    scope.openDatePicker = function() {
        scope.datepicker = true;
    };

    scope.openDueDatePicker = function() {
        scope.dueDatePicker = true;
    };

    scope.addNewItem = function(){
        scope.invoiceOBJ.items.push({
            quantity: 1,
            description: '',
            unitCost: 0,
            amount: 0
        });
    }

    scope.removeItem = function(item){
        for ( var i in scope.invoiceOBJ.items )
        {
            if ( scope.invoiceOBJ.items[i].$$hashKey == item.$$hashKey )
            {
                scope.invoiceOBJ.items.splice(i, 1);
                scope.itemAmount.splice(i, 1);
                break;
            }
        }
    }

    scope.addDiscount = function(){
        scope.addDiscountVar = true;
    }

    scope.removeDiscount = function(){
        scope.addDiscountVar = false;
        scope.invoiceOBJ.discount = 0;
        scope.calculate();
    }

    scope.addTax = function(){
    	scope.addTaxVar = true;
    }

    scope.removeTax = function(){
    	scope.addTaxVar = false;
        scope.invoiceOBJ.tax = 0;
        scope.calculate();
    }

    scope.addShipping = function(){
    	scope.addShippingVar = true;
    }

    scope.removeShipping = function(){
    	scope.addShippingVar = false;
        scope.invoiceOBJ.shipping = 0;
        scope.calculate();
    }

    scope.saveInvoice = function(status, invoiceInfo){
    	
        console.log('saveInvoice: ', status, invoiceInfo);
    	
    	if ( status )
    	{
            var url = scope.page == "edit" ? AR.UPDATE_INVOICE + S.params.id : AR.SAVE_INVOICE;

            invoiceInfo.date1 = angular.element('input[name="invoiceDate"]').val();
            invoiceInfo.dueDate1 = angular.element('input[name="invoiceDueDate"]').val();

	    	U.upload({
	    		url: url,
	    		data: invoiceInfo
	    	})
	    	.then(function(response) {
	            console.log(response);

                scope.serverErrors = '';
	            scope.successMsg = '';
	            
                if ( response.status == 200 &&  response.data.status != 'fail' )
	            {
	                scope.successMsg = ' !'; //response.data.successMessage;                
                    S.go('invoice-edit', {id: response.data.responseData});
	            }
	            else
	            {
	                scope.serverErrors = HS.serverSideErrors(response.data);
	            }
	        }, function (error) {
	            scope.successMsg = '';
	            // console.log(error);
	            if ( error.status == 500 )
	            {
	                scope.serverErrors = AR.SERVER_ERROR;
	            }
	        });
	    }
    }

    //send invoice in email...
    scope.sendViaEmail = function($status, $mailInfo){
        if ( $status )
        {
            angular.extend($mailInfo, scope.invoiceOBJ);

            $mailInfo.date1 = angular.element('input[name="invoiceDate"]').val();
            $mailInfo.dueDate1 = angular.element('input[name="invoiceDueDate"]').val();

            $url = SS.getToken() ? AR.EMAIL_INVOICE + "?token=" + SS.getToken() : AR.EMAIL_INVOICE;
            SR.makeServerRequest(AR.POST_REQUEST, AR.JSON_REQUEST_DATA, $url, $mailInfo)
            .success(function(response, status){
                console.log('emailInvoice: ', response, status);
            });

            // console.log('emailsentData: ', $mailInfo, AR.EMAIL_INVOICE);
        }        

        // console.log('sendViaEmail: ', $status, $mailInfo, angular.extend($mailInfo, scope.invoiceOBJ), scope.invoiceOBJ);
    }

    var sendMailModalInstance = '';

    scope.cancelMail = function(){
        sendMailModalInstance.dismiss();
    }

    scope.emailInvoice = function(){
        sendMailModalInstance = M.open({
            templateUrl: "views/emailForm.html",
            backdrop: 'static',
            scope: scope
        });
    }
    //send invoice in email...

    scope.downloadInvoice = function(form) {
        if ( form.$invalid ) { form.$setSubmitted(); return false; }

        var invoiceInfo = angular.copy(scope.invoiceOBJ);
        invoiceInfo.date1 = angular.element('input[name="invoiceDate"]').val();
        invoiceInfo.dueDate1 = angular.element('input[name="invoiceDueDate"]').val();

        $('form#pdf_form #invoice_field').val(angular.toJson({invoice: invoiceInfo}));
        L.path('/download-success');

        if ( SS.getToken() )
        {
            $('form#pdf_form').attr({'action':AR.DOWNLOAD_INVOICE + "?token=" + SS.getToken()}).submit();
        }
        else
        {
            $('form#pdf_form').attr({'action':AR.DOWNLOAD_INVOICE}).submit();   
        }
    }

    scope.verifyAccount = function(){
        SR.makeServerRequest(AR.GET_REQUEST, undefined, AR.USER_VERIFY_ACCOUNT)
        .success(function(response, status){
            console.log('verifyAccount: ', response, status);
        });
    }
}]);

InvoiceApp.directive('num', [function() {
    return {
        restrict: 'A',
        require: '?ngModel',
        link: function(scope, element, attrs, ngModel) {
            
            if ( 'undefined' !== typeof attrs.type && 'number' === attrs.type && ngModel ) 
            {
                ngModel.$formatters.push(function(modelValue) {
                    console.log('formatters', modelValue);
                    return Number(modelValue);
                });

                ngModel.$parsers.push(function(viewValue) {
                    console.log('parsers', viewValue);
                    return Number(viewValue);
                });
            }
        }
    }
}]);

InvoiceApp.controller('InvoiceList', ['$scope', 'ServerRequest', 'API_RESOURCES', 'HelperService', 'InvoiceList', '$state', '$stateParams', function(scope, SR, AR, HS, IL, S, SP) {

    scope.meta = function(invoice) {
        var data = invoice && invoice.invoice_data;
        if (!data) {
            return {};
        }
        if (angular.isString(data)) {
            try {
                return JSON.parse(data) || {};
            } catch (e) {
                return {};
            }
        }
        return data;
    };

    if ( IL && IL.status == 200 && IL.data.status == "success" )
    {
        scope.title = SP.type ? SP.type : 'Invoice';
        scope.InvoiceList = IL.data.responseData || [];
        scope.InvoiceListLength = scope.InvoiceList.length; 
        scope.itemsPerPage = 10;
        scope.currentPage = 1;

        function makePagination(){
            var begin = ((scope.currentPage - 1) * scope.itemsPerPage);
            var end = begin + scope.itemsPerPage;
            scope.List = scope.InvoiceList.slice(begin, end);
        }
        //first time - first page...
        makePagination();

        scope.pageChanged = function() {
            makePagination();
        };

        scope.deleteInvoice = function(invoiceId){
            if (!window.confirm('Delete this invoice?')) {
                return;
            }

            SR.makeServerRequest(AR.DELETE_REQUEST, undefined, AR.DELETE_INVOICE + invoiceId)
            .success(function(response, status){

                scope.serverErrors = '';
                scope.successMsg = '';
                
                if ( status == 200 &&  response.status != 'fail' )
                {
                    scope.successMsg = response.successMessage;

                    scope.InvoiceList = scope.InvoiceList.filter(function(item) {
                        return item.id != invoiceId;
                    });
                    scope.InvoiceListLength = scope.InvoiceList.length;
                    makePagination();
                }
                else
                {
                    scope.serverErrors = HS.serverSideErrors(response);
                }
            });
        }
    } else {
        scope.List = [];
        scope.InvoiceList = [];
        scope.InvoiceListLength = 0;
        scope.title = SP.type ? SP.type : 'Invoice';
    }
}]);
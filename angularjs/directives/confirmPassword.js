InvoiceApp.directive('validPasswordConfirm', function() {
    return {
        require: 'ngModel',
        link: function(scope, elm, attrs, ctrl) {

            ctrl.$setValidity('noMatch', true);

            attrs.$observe('validPasswordConfirm', function (newVal) {
                if (newVal === 'true')
                {
                    ctrl.$setValidity('noMatch', true);
                }
                else
                {
                    ctrl.$setValidity('noMatch', false);
                }
            });
        }
    }
});
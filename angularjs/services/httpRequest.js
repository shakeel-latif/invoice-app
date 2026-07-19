InvoiceApp.factory('authInterceptor', function($q, $injector, SessionService, FlashService) {
    return {
        'request': function (config, data) {
            config.headers = config.headers || {};
            // console.log('request authInterceptor: ', config, data);
            //include token only when it is api call not the angularjs templates...
            if ( config.url.indexOf('.html') == -1 && SessionService.getLoginStatus() )
            {
                config.headers.Authorization = 'Bearer ' + SessionService.getToken();
            }
            return config;
        },
        'responseError': function (res) {
            console.log('response authInterceptor: ', res);
            if ( res.data && res.data.type == 'auth' )
            {
                FlashService.setMessage('loginFailed', res.data.errorMessage);
                SessionService.clearUserSession();
                SessionService.loginPage($injector.get('$state'));
            }
            return $q.reject(res);
        }
    };
});

InvoiceApp.config(['$httpProvider', function($httpProvider) {
    $httpProvider.interceptors.push('authInterceptor');
}]);

InvoiceApp.service('ServerRequest', function($http){

    this.makeServerRequest = function(requestType, requestDataFormat, requestUrl, requestData) {

        switch ( requestType )
        {
            case 'get' :
            {
                return angular.isUndefined(requestData) ? $http.get(requestUrl) : $http.get(requestUrl, {params:requestData});
            }
            case 'post' :
            {
                if ( requestDataFormat == 'json' )
                {
                    return $http.post(requestUrl, requestData);
                }
                else
                {
                    return $http.post(requestUrl, requestData, getHttpConfObj());
                }
            }
            case 'delete':
            {
                if ( requestDataFormat == 'json' )
                {
                    return $http.delete(requestUrl, requestData);
                }
                else
                {
                    return $http.delete(requestUrl, {params: requestData}, getHttpConfObj());
                }
            }
            case 'update':
            {
                if ( requestDataFormat == 'json' )
                {
                    return $http.put(requestUrl, requestData);
                }
                else
                {
                    return $http.put(requestUrl, requestData, getHttpConfObj());
                }
            }
        }
    };

    function getHttpConfObj()
    {
        return {
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                transformRequest: function(obj) {
                    var str = [];
                    for ( var p in obj )
                        str.push(encodeURIComponent(p) + "=" + encodeURIComponent(obj[p]));
                    return str.join("&");
                }
            };
    }
});
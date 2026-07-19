InvoiceApp.service('ManageRoutes', ['$rootScope', 'SessionService', 'ServerRequest', 'API_RESOURCES', '$location', '$state', function($rootScope, SS, SR, AR, $location, $state){

    this.manageStates = function(event, toState, toParams, fromState, fromParams){

        // if ( toState.retryInProgress )
        // {
        //     console.log('state: ', toState.retryInProgress);
        //     toState.retryInProgress = false;
        //     return;
        // }

        // event.preventDefault();

        // console.log('event: ', event);
        // console.log('toState: ', toState);
        // console.log('toParams: ', toParams);
        // console.log('fromState: ', fromState);
        // console.log('fromParams: ', fromParams);
    }

    this.manageRoutes = function(rEvent, rNext, rCurrent){

        //$(window).on('mouseover', (function () {
        //    window.onbeforeunload = null;
        //}));
        //$(window).on('mouseout', (function () {
        //    window.onbeforeunload = ConfirmLeave;
        //}));

        //alert(rNext.$$route.originalPath);

        function ConfirmLeave() {
            //return "Are you Really want to Quit this Page!";
            return "";
        }

        var prevKey = "";

        var F5 = 116;
        var wW = 87;
        var rR = 82;
        var F4 = 115;
        var Alt = 18;
        var Ctrl = 17;

        //$(document).keydown(function (e) {
        //
        //    //if ( e.key == "F5" )
        //    if ( e.keyCode == F5 )
        //    {
        //        window.onbeforeunload = ConfirmLeave;
        //    }
        //    //else if (e.key.toUpperCase() == "W" && prevKey == "CONTROL")
        //    else if ( e.keyCode == wW && prevKey == Ctrl )
        //    {
        //        window.onbeforeunload = ConfirmLeave;
        //    }
        //    //else if (e.key.toUpperCase() == "R" && prevKey == "CONTROL")
        //    else if ( e.keyCode == rR && prevKey == Ctrl )
        //    {
        //        window.onbeforeunload = ConfirmLeave;
        //    }
        //    //else if (e.key.toUpperCase() == "F4" && (prevKey == "ALT" || prevKey == "CONTROL"))
        //    else if ( e.keyCode == F4 && ( prevKey == Alt || prevKey == Ctrl ) )
        //    {
        //        window.onbeforeunload = ConfirmLeave;
        //    }
        //
        //    //prevKey = e.key.toUpperCase();
        //
        //    prevKey = e.keyCode;
        //
        //    console.log('previous key: ', prevKey);
        //});


        function routeLogic()
        {
            var routeParametersString = '';
            var pathParams = '';

            if ( rNext.keys.length > 0 )
            {
                rNext.keys.forEach(function(item) {
                    routeParametersString += '/:' + item.name;
                    pathParams += '/' + rNext.params[item.name];

                    //console.log('itemsNames: ', routeParametersString.trim());
                    //console.log('itemsValues: ', pathParams.trim());
                });
            }

            if ( routeParametersString.length !== 0 )
            {
                //  console.log('extra parameter exists');
                //check the string available or not... if available than
                if ( rNext.$$route.originalPath.indexOf(routeParametersString) >= 0 )
                {
                    //    console.log('spliting a string for routeParametersString', rNext.$$route.originalPath.split(routeParametersString)[0] + pathParams);
                    //split string...

                    if ($location.$$path.split('/')[3] == undefined)
                    {
                        $location.path(rNext.$$route.originalPath.split(routeParametersString)[0] + pathParams);
                    }
                    else
                    {
                        $location.path(rNext.$$route.originalPath.split(routeParametersString)[0] + pathParams +'/'+ $location.$$path.split('/')[3]);
                    }
                }
            }
            else
            {
                $location.path(rNext.$$route.originalPath);
            }
        }

        if ( rNext.$$route !== undefined && rNext.$$route.loginRequired === undefined && SS.getLoginStatus() !== null )
        {
            if ( rNext.$$route.originalPath == '/' )
            {
                $location.path('/fan-feed');
            }
        }
        //allow all links that does not depend on either user login or not...
        else if ( rNext.$$route !== undefined && rNext.$$route.loginRequired === undefined )
        {
            console.log('first block');
            routeLogic();
        }
        //allow all links that does depend on login functionality... in other words hide all pages that should not display without login...
        else if(rNext.$$route !== undefined && rNext.$$route.loginRequired === true && SS.getLoginStatus() !== null )
        {
            console.log('second block');
            routeLogic();
        }
        //hide all pages that should not display after login... for example login page, password reset...
        else if(rNext.$$route !== undefined  && rNext.$$route.loginRequired === false && SS.getLoginStatus() !== null )
        {
            console.log('third block...');
            rEvent.preventDefault();
        }
        //pages that should be show before login but should not after login...
        else if(rNext.$$route !== undefined  && rNext.$$route.loginRequired === false && SS.getLoginStatus() === null )
        {
            console.log('fourth block');
            routeLogic();
        }
        //hide all pages that should not display before login... for example profile page...
        else if(rNext.$$route !== undefined && rNext.$$route.loginRequired === true && SS.getLoginStatus() === null )
        {
            console.log('fifth block');
            rEvent.preventDefault();
            $location.url($location.path());
            $location.path('/login');
        }
    }
}]);

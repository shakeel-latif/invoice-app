InvoiceApp.service('HelperService', ['$state', function($state){
    
    this.dataURItoBlob = function(dataURI)
    {
        // convert base64/URLEncoded data component to raw binary data held in a string
        var byteString;
        if (dataURI.split(',')[0].indexOf('base64') >= 0)
            byteString = atob(dataURI.split(',')[1]);
        else
            byteString = unescape(dataURI.split(',')[1]);

        // separate out the mime component
        var mimeString = dataURI.split(',')[0].split(':')[1].split(';')[0];

        // write the bytes of the string to a typed array
        var ia = new Uint8Array(byteString.length);

        for ( var i = 0; i < byteString.length; i++ )
        {
            ia[i] = byteString.charCodeAt(i);
        }

        return new Blob([ia], {type: mimeString});
    };

    this.getImageMimeTypes = function() {
      return ['image/png', 'image/jpeg', 'image/gif', 'image/tif', 'image/tiff'];
    };

    this.serverSideErrors = function(data){

        var errors = [];
        
        if ( !angular.isUndefined(data.errorMessage) )
        {
            errors.push(data.errorMessage);
        }

        if ( !angular.isUndefined(data.responseData) )
        {
            for (var error in data.responseData)
            {
                if (angular.isArray(data.responseData[error]))
                {
                    for (var i = 0; i < data.responseData[error].length; i++)
                    {
                        errors.push(data.responseData[error][i]);
                    }
                }
            }
        }

        return errors;
    }

}]);
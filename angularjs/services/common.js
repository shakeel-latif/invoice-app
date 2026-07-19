InvoiceApp.service('Common', ['SessionService', 'ServerRequest', 'API_RESOURCES', '$state',  function(SS, SR, AR, state){

	this.getUser = function(user){
		SR.makeServerRequest(AR.GET_REQUEST, undefined, AR.ADMIN_PROFILE)
	    .success(function(response, status){
	        if ( status == 200 &&  response.status == 'success' )
	        {
	        	user(response.responseData);
	        }
	        else
	        {
	        	user(null);
	        }
	    })
	    .error(function(){
	    	user(null);
	    });
	};

	this.logout = function(){
		SR.makeServerRequest(AR.DELETE_REQUEST, undefined, AR.LOGOUT)
	    .success(function(response, status){
	    	SS.clearUserSession();
	    	SS.loginPage(state);
	    });
	}

}]);


function LogoService(lss, LZString, md5)
{
    var Logo = {}, cached = {};
    Logo.store = function(logo) {
        var hash = md5.hash(logo),
            k = key(hash);
        if ("undefined" == typeof cached[hash] && !lss.get(k)) {
            var compressed = LZString.compressToUTF16(logo);
            lss.add(k, compressed), cached[hash] = logo
        }
        return hash
    };

    Logo.retrieve = function(hash) {
        if ("undefined" == typeof cached[hash]) {
            var compressed = lss.get(key(hash));
            cached[hash] = LZString.decompressFromUTF16(compressed)
        }
        return cached[hash]
    };
    Logo.read = function(element, success, failure) {
        var reader = new FileReader,
            files = element.files,
            file = files[0];
        reader.onload = function(e) {
            return e = e || window.event, file.size > 786432 ? void failure("The image you have selected is too large. It must be 768KB or less") : $.inArray(file.type, ["image/jpeg", "image/gif", "image/pjpeg", "image/png"]) == -1 ? void failure("The image you uploaded is not in a file type we accept. Please use a JPEG, PNG, or GIF") : void success(e.target.result)
        };
        reader.onerror = function(e) {
            switch (e = e || window.event, e.target.error.code) {
                case e.target.error.NOT_FOUND_ERR:
                    failure("File not found!");
                    break;
                case e.target.error.NOT_READABLE_ERR:
                    failure("File not readable!");
                    break;
                case e.target.error.ABORT_ERR:
                    failure("Read operation was aborted!");
                    break;
                case e.target.error.SECURITY_ERR:
                    failure("File is in a locked state!");
                    break;
                case e.target.error.ENCODING_ERR:
                    failure('The file is too long to encode in a "data://" URL.');
                    break;
                default:
                    failure("Read error.")
            }
        };
        reader.readAsDataURL(file)
    };
    Logo.clear = function() {
        cached = {}
    };
    var key = function(hash) {
        return "logo-" + hash
    };
    return Logo;
}
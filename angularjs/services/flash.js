InvoiceApp.service('FlashService', function(){

	this.flashMessages = [];

	this.setMessage = function(key, messsage){
		this.flashMessages[key] = messsage;
	}

	this.getMessage = function(key){
		return angular.isUndefined(this.flashMessages[key]) === true ? false : this.flashMessages[key];
	}

	this.getMessages = function(){
		return this.flashMessages;
	}
});
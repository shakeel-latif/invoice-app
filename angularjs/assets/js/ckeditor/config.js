/**
 * @license Copyright (c) 2003-2015, CKSource - Frederico Knabben. All rights reserved.
 * For licensing, see LICENSE.md or http://ckeditor.com/license
 */

CKEDITOR.editorConfig = function( config ) {
	// Define changes to default configuration here. For example:
	
	// The toolbar groups arrangement, optimized for two toolbar rows.
	config.toolbarGroups = [
		{ name: 'paragraph', groups: [ 'list', 'indent', 'blocks', 'align', 'bidi', 'paragraph' ] },
		{ name: 'basicstyles', groups: [ 'basicstyles', 'cleanup' ] },
		{ name: 'colors', groups: [ 'colors' ] },
		{ name: 'links', groups: [ 'links' ] },
		'/',
		{ name: 'styles', groups: [ 'styles' ] },
		{ name: 'editing', groups: [ 'find', 'selection', 'spellchecker', 'editing' ] },
		{ name: 'insert', groups: [ 'insert' ] },
	];

	// config.language = 'fr';
	// Match app chrome (navbar #353940) instead of the old lime green
	config.uiColor = '#4a5560';
	config.toolbarCanCollapse = true;
	config.removePlugins = 'language,save,div,flash,about,smiley,forms,iframe,pagebreak';
	config.removeButtons = 'Source,Save,NewPage,Preview,Form,Checkbox,Radio,TextField,Textarea,Select,Button,ImageButton,HiddenField,CreateDiv,Language,About,Maximize,Flash,Smiley,PageBreak,Iframe,Image';
	//activate spell cheker on startup... 
	config.scayt_autoStartup = true;

	// config.extraPlugins = 'popup';
    // config.extraPlugins = 'filebrowser';
    // config.extraPlugins = 'toolbar';
    // config.extraPlugins = 'notification';
    // config.extraPlugins = 'lineutils';
    // config.extraPlugins = 'filetools';
    // config.extraPlugins = 'widget';
    // config.extraPlugins = 'notificationaggregator';
    // config.extraPlugins = 'uploadwidget';
    // config.extraPlugins = 'uploadimage';
    // config.extraPlugins = 'image2';
    // config.hideDialogFields="image:info:htmlPreview";
    // config.extraPlugins = 'autolink';
    // config.extraPlugins = 'undo';
    // config.extraPlugins = 'autoembed';

	// Set the most common block elements.
	// config.forcePasteAsPlainText = true;
	// config.pasteFilter = 'plain-text';
	// config.format_tags = 'p;h1;h2;h3;pre';
    // CKEDITOR.config.scayt_autoStartup = true;
    //config.filebrowserBrowseUrl = 'https://api.talentedhuman.com/index.php/upload';
    //config.filebrowserUploadUrl = 'http://localhost/talentedhuman/assets/js/ckeditor/uploader/upload.php';
	// config.filebrowserUploadUrl = 'https://www.talentedhuman.com/assets/js/ckeditor/uploader/upload.php';
        
	// Simplify the dialog windows.
	// config.removeDialogTabs = 'image:advanced;link:advanced';
};
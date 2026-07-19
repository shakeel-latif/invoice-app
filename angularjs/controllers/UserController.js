// (function() {
//     "use strict";
//     var Invoiced = {
//         config: {
//             decimalSeparator: ".",
//             thousandsSeparator: ","
//         }
//     };
//     "undefined" != typeof exports ? ("undefined" != typeof module && module.exports && (exports = module.exports = Invoiced), exports.Invoiced = Invoiced) : this.Invoiced = Invoiced
// }).call(this),
//     function() {
//         "use strict";
//         angular.module("app", ["LocalStorageModule", "ui.bootstrap", "vButton", "ngRoute", "ngSanitize"]).constant("Invoiced", Invoiced).config(["$routeProvider", function($routeProvider) {
//             angular.module("LocalStorageModule", []).constant("prefix", "invoiced"), $routeProvider.when("/", {
//                 controller: "NewInvoiceController",
//                 redirectTo: "/new"
//             }).when("/new", {
//                 controller: "NewInvoiceController",
//                 template: ""
//             }).when("/last", {
//                 controller: "LastInvoiceController",
//                 template: ""
//             }).when("/invoices", {
//                 controller: "MyInvoicesController",
//                 templateUrl: "/templates/invoices.html"
//             }).when("/help", {
//                 templateUrl: "/templates/help.html"
//             }).when("/:invoiceId", {
//                 controller: "InvoiceController",
//                 templateUrl: "/templates/invoice.html"
//             }).when("/:invoiceId/thanks/download", {
//                 templateUrl: "/templates/thanks.html",
//                 controller: "ThanksController",
//                 resolve: {
//                     type: function() {
//                         return "download"
//                     }
//                 }
//             }).when("/:invoiceId/thanks/sent", {
//                 templateUrl: "/templates/thanks.html",
//                 controller: "ThanksController",
//                 resolve: {
//                     type: function() {
//                         return "send"
//                     }
//                 }
//             }).otherwise({
//                 redirectTo: "/last"
//             })
//         }]).run(["$rootScope", "$location", "$window", function($rootScope, $location, $window) {
//             $("#static").remove(), Cookies.get("gotit") && $window.toggleLearnMore(!1), $rootScope.$on("$routeChangeSuccess", function() {
//                 $window.ga && $window.ga("send", "pageview", {
//                     page: $location.path()
//                 }), $window.scrollTo(0, 0)
//             })
//         }])
//     }(),
//     function() {
//         "use strict";
//         var affixOffset = 237,
//             toggleLearnMore = this.toggleLearnMore = function(animate) {
//                 animate = "undefined" == typeof animate || animate;
//                 var $learnMore = $(".learn-more");
//                 animate ? $learnMore.addClass("animate") : $learnMore.removeClass("animate"), $learnMore.toggleClass("show"), $(".learn-more-btn.nav").toggleClass("active"), affixOffset = $learnMore.hasClass("show") ? 237 : 0
//             };
//         this.affixInvoiceControls = function() {
//             $("#invoice-controls-affix").affix({
//                 offset: {
//                     top: function() {
//                         return 37 + affixOffset
//                     }
//                 }
//             })
//         }, $(function() {
//             FastClick.attach(document.body), $(".learn-more-btn").click(function(e) {
//                 toggleLearnMore(), $(this).hasClass("got-it") && Cookies.set("gotit", !0, {
//                     expires: 1e3
//                 }), e.preventDefault()
//             })
//         });
//         var currencySymbol = this.currencySymbol = function(currency) {
//                 var c = "undefined" != typeof currency ? currency.toLowerCase() : "usd";
//                 return "undefined" != typeof Invoiced.config.currencies[c] ? Invoiced.config.currencies[c].symbol : Invoiced.config.currencies.usd.symbol
//             },
//             formatMoney = this.formatMoney = function(num, decimal_separator, thousands_separator) {
//                 return parseFloat(parseFormattedNumber("" + num, decimal_separator, thousands_separator)).formatMoney(2, decimal_separator, thousands_separator)
//             };
//         this.currencyFormat = function(num, currency, decimal_separator, thousands_separator) {
//             var prefix = num <= -.01 ? '<span class="negative-sign">&#8211;</span>' : "";
//             num = Math.abs(num);
//             var amount = formatMoney(num, decimal_separator, thousands_separator),
//                 parts = amount.split(decimal_separator);
//             return prefix + '<span class="currency-amount"><span class="currency-symbol">' + currencySymbol(currency) + "</span>" + parts[0] + ("00" != parts[1] ? '<span class="currency-decimal">' + decimal_separator + '</span><span class="currency-fraction">' + parts[1] + "</span>" : "") + "</span>"
//         };
//         var parseFormattedNumber = this.parseFormattedNumber = function(val, decimalSeparator, thousandsSeparator) {
//             var dRegex = new RegExp("\\" + decimalSeparator, "g"),
//                 tRegex = new RegExp("\\" + thousandsSeparator, "g");
//             return val.replace(tRegex, "").replace(dRegex, ".")
//         };
//         Number.prototype.formatMoney = function(c, d, t) {
//             var n = this,
//                 c = isNaN(c = Math.abs(c)) ? 2 : c,
//                 d = "undefined" == typeof d ? "," : d,
//                 t = "undefined" == typeof t ? "." : t,
//                 s = n < 0 ? "-" : "",
//                 i = parseInt(n = Math.abs(+n || 0).toFixed(c)) + "",
//                 j = (j = i.length) > 3 ? j % 3 : 0,
//                 res = s + (j ? i.substr(0, j) + t : "") + i.substr(j).replace(/(\d{3})(?=\d)/g, "$1" + t) + (c ? d + Math.abs(n - i).toFixed(c).slice(2) : "");
//             return "-0.00" == res && (res = "0.00"), res
//         }, this.firstline = function(input) {
//             return "undefined" != typeof input && input ? (input + "").split("\n", 1)[0] : ""
//         }, this.nl2br = function(input) {
//             return "undefined" != typeof input ? (input + "").replace(/([^>\r\n]?)(\r\n|\n\r|\r|\n)/g, "$1<br />$2") : ""
//         }
//     }.call(this),
//     function() {
//         "use strict";

//         function EmailController($scope, $http, $modalInstance, $window, Email, invoice) {
//             $scope.invoice = invoice, $scope.email = Email.new(), $scope.email.from_name = $window.firstline($scope.invoice.from), $scope.email.to_name = $window.firstline($scope.invoice.to), "" === $scope.email.message && ($scope.email.message = "Hi,\n\nA new invoice has been created on your account. You may find a PDF of your invoice attached.\n\nThank you for your business!"), $scope.sending = !1, $scope.send = function(invoice, email) {
//                 $scope.sending = !0;
//                 var params = angular.copy(invoice);
//                 params.email = email.to, params.from_email = email.from, params.message = email.message, params.paypal = email.paypal, params.venmo = email.venmo, params.square_cashtag = !!email.square_cash && email.square_cashtag, $scope.error = !1, $http({
//                     method: "POST",
//                     url: "/email?source=lite",
//                     data: params
//                 }).success(function(response) {
//                     response.success ? $modalInstance.close(email) : response.error ? $scope.error = response.error : $scope.error = "Error: invalid response", $scope.sending = !1
//                 }).error(function() {
//                     $scope.error = "There was a problem sending your email.", $scope.sending = !1
//                 })
//             }, $scope.saveDefaults = function() {
//                 $scope.email.makeDefault()
//             }, $scope.isDefault = function() {
//                 return $scope.email.isDefault()
//             }, $scope.cancel = function() {
//                 $modalInstance.dismiss("cancel")
//             }
//         }
//         angular.module("app").controller("EmailController", EmailController), EmailController.$inject = ["$scope", "$http", "$modalInstance", "$window", "Email", "invoice"]
//     }(),
//     function() {
//         "use strict";

//         function InvoiceController($scope, $location, $timeout, $modal, $routeParams, $window, Invoice, Invoiced, Logo, LeavePageWarning) {
//             var self = this;
//             if ($scope.invoice = Invoice.find($routeParams.invoiceId), !$scope.invoice) return void $location.path("/new");
//             Invoice.setLastInvoice($scope.invoice), self.original = angular.copy($scope.invoice), $scope.$watch("invoice", function(newVal) {
//                 return !!newVal && ($scope.invoice.fields.discounts && ($scope.discountIsRate = "%" === $scope.invoice.fields.discounts), $scope.invoice.fields.tax && ($scope.taxIsRate = "%" === $scope.invoice.fields.tax), void $scope.invoice.calculate())
//             }, !0), $scope.discountIsRate = "%" === $scope.invoice.fields.discounts, $scope.taxIsRate = "%" === $scope.invoice.fields.tax, $scope.$watch("discountIsRate", function(value) {
//                 $scope.invoice.fields.discounts && (value ? $scope.invoice.fields.discounts = "%" : $scope.invoice.fields.discounts = !0)
//             }), $scope.$watch("taxIsRate", function(value) {
//                 $scope.invoice.fields.tax && (value ? $scope.invoice.fields.tax = "%" : $scope.invoice.fields.tax = !0)
//             }), LeavePageWarning.block(), $scope.currencyName = $scope.invoice.currency.toUpperCase(), $scope.numInvoices = Invoice.totalInvoices(), $scope.downloadPDF = function() {
//                 $scope.invoice.draft = !1, save(), $("#pdf_json").val(angular.toJson($scope.invoice)), LeavePageWarning.unblock(), $location.path("/" + $scope.invoice.id + "/thanks/download"), $("#pdf_form").submit()
//             }, $scope.emailModal = function() {
//                 $scope.invoice.draft = !1, save();
//                 var modalInstance = $modal.open({
//                     templateUrl: "/templates/email.html",
//                     controller: "EmailController",
//                     resolve: {
//                         invoice: function() {
//                             return $scope.invoice
//                         }
//                     }
//                 });
//                 modalInstance.result.then(function(email) {
//                     $location.path("/" + $scope.invoice.id + "/thanks/sent"), $location.search("from", email.from), $location.search("to", email.to)
//                 }, function() {})
//             };
//             var save = function() {
//                 $scope.invoice.save(), self.original = angular.copy($scope.invoice)
//             };
//             $scope.saveDefaults = function() {
//                 $window.confirm("Do you want to make this invoice the default template, overwriting the current one?") && $scope.invoice.makeDefault()
//             }, $scope.isClean = function() {
//                 return angular.equals(self.original, $scope.invoice)
//             }, $scope.isDefault = function() {
//                 return $scope.invoice && $scope.invoice.isDefault()
//             }, $scope.selectCurrency = function() {
//                 var modalInstance = $modal.open({
//                     templateUrl: "/templates/currency-selector.html",
//                     controller: "SelectCurrencyController",
//                     resolve: {
//                         currency: function() {
//                             return $scope.invoice.currency
//                         }
//                     },
//                     windowClass: "add-currency-modal",
//                     size: "sm"
//                 });
//                 modalInstance.result.then(function(currency) {
//                     $scope.invoice.currency = currency.code, $scope.currencyName = currency.code.toUpperCase()
//                 }, function() {})
//             }, $scope.changeLogo = function(element) {
//                 Logo.read(element, function(logo) {
//                     $scope.$apply(function() {
//                         $scope.invoice.setLogo(logo)
//                     })
//                 }, function(error) {
//                     $window.alert(error)
//                 })
//             }, $scope.removeLogo = function() {
//                 $scope.invoice.removeLogo()
//             }, $scope.addLineItem = function() {
//                 $scope.invoice.addLineItem(), $timeout(function() {
//                     $(".items-table .item-row:last-child .name .form-control").focus()
//                 })
//             }, $scope.deleteLineItem = function(item) {
//                 $scope.invoice.deleteLineItem(item)
//             }, $scope.addDiscount = function() {
//                 $scope.invoice.fields.discounts = "%"
//             }, $scope.removeDiscount = function() {
//                 $scope.invoice.fields.discounts = !1
//             }, $scope.addTax = function() {
//                 $scope.invoice.fields.tax = "%"
//             }, $scope.removeTax = function() {
//                 $scope.invoice.fields.tax = !1
//             }, $scope.addShipping = function() {
//                 $scope.invoice.fields.shipping = !0
//             }, $scope.removeShipping = function() {
//                 $scope.invoice.fields.shipping = !1
//             }, $scope.$on("leavePageWarning", function() {
//                 $scope.invoice && $scope.invoice.save()
//             }), $scope.$on("$routeChangeStart", function() {
//                 $scope.invoice && $scope.invoice.save(), LeavePageWarning.unblock()
//             }), $($window).width() > 767 && $timeout(function() {
//                 $window.affixInvoiceControls()
//             }, 50)
//         }
//         angular.module("app").controller("InvoiceController", InvoiceController), InvoiceController.$inject = ["$scope", "$location", "$timeout", "$modal", "$routeParams", "$window", "Invoice", "Invoiced", "Logo", "LeavePageWarning"]
//     }(),
//     function() {
//         "use strict";

//         function LastInvoiceController($location, Invoice) {
//             var invoice = Invoice.getLastInvoice();
//             $location.path("/" + invoice.id)
//         }
//         angular.module("app").controller("LastInvoiceController", LastInvoiceController), LastInvoiceController.$inject = ["$location", "Invoice"]
//     }(),
//     function() {
//         "use strict";

//         function MyInvoicesController($scope, $window, Invoice) {
//             var exportProperties = ["to", "number", "purchase_order", "date", "payment_terms", "due_date", "items", "currency", "fields", "discounts", "tax", "shipping"];
//             $scope.delete = function(invoice, $event) {
//                 $window.confirm("Are you sure you want to delete this invoice?") && invoice.delete() && ($scope.invoices = Invoice.findAll()), $event.preventDefault()
//             }, $scope.clearAll = function() {
//                 $window.confirm("Are you sure you want to permanently delete all of your invoices?") && Invoice.deleteAll() && ($scope.invoices = [])
//             }, $scope.export = function() {
//                 var invoices = [];
//                 angular.forEach($scope.invoices, function(invoice) {
//                     var _invoice = {};
//                     angular.forEach(exportProperties, function(property) {
//                         _invoice[property] = invoice[property]
//                     }), invoices.push(_invoice)
//                 }), $("#csv_json").val(angular.toJson({
//                     invoices: invoices
//                 })), $("#csv_form").submit()
//             }, $scope.invoices = Invoice.findAll()
//         }
//         angular.module("app").controller("MyInvoicesController", MyInvoicesController), MyInvoicesController.$inject = ["$scope", "$window", "Invoice"]
//     }(),
//     function() {
//         "use strict";

//         function NewInvoiceController($location, Invoice) {
//             var invoice = Invoice.new();
//             invoice.save(), $location.path("/" + invoice.id)
//         }
//         angular.module("app").controller("NewInvoiceController", NewInvoiceController), NewInvoiceController.$inject = ["$location", "Invoice"]
//     }(),
//     function() {
//         "use strict";

//         function SelectCurrencyController(Invoiced, $scope, $modalInstance, $timeout, $window, currency) {
//             $scope.selected = currency, $scope.currencies = [], angular.forEach(Invoiced.config.currencies, function(currency, code) {
//                 currency.symbol && $scope.currencies.push({
//                     symbol: currency.symbol,
//                     name: currency.name,
//                     code: code
//                 })
//             }), $scope.select = function(currency) {
//                 $modalInstance.close(currency)
//             }, $scope.cancel = function() {
//                 $modalInstance.dismiss("cancel")
//             }, $($window).width() > 767 && $timeout(function() {
//                 $(".modal-selector .search input").focus()
//             }, 50)
//         }
//         angular.module("app").controller("SelectCurrencyController", SelectCurrencyController), SelectCurrencyController.$inject = ["Invoiced", "$scope", "$modalInstance", "$timeout", "$window", "currency"]
//     }(),
//     function() {
//         "use strict";

//         function ThanksController($scope, $http, $routeParams, $location, $window, $timeout, type) {
//             $scope.type = type, $scope.invoiceId = $routeParams.invoiceId, $scope.emailTo = $routeParams.to, $scope.email = $routeParams.from, $scope.feedback = "", $scope.sending = !1, $scope.sendFeedback = function(email, feedback) {
//                 $scope.sending = !0, $scope.feedbackError = !1, $http({
//                     method: "POST",
//                     url: "/feedback",
//                     data: {
//                         email: email,
//                         feedback: feedback
//                     }
//                 }).success(function(response) {
//                     response.success ? $scope.feedbackSent = !0 : response.error ? $scope.feedbackError = response.error : $scope.feedbackError = "Error: invalid response", $scope.sending = !1
//                 }).error(function() {
//                     $scope.feedbackError = "There was a problem sending your feedback.", $scope.sending = !1
//                 })
//             }, $timeout(function() {
//                 "undefined" != typeof $window.FB && $window.FB.XFBML.parse(), "undefined" != typeof $window.twttr && $window.twttr.widgets.load()
//             })
//         }
//         angular.module("app").controller("ThanksController", ThanksController), ThanksController.$inject = ["$scope", "$http", "$routeParams", "$location", "$window", "$timeout", "type"]
//     }(),
//     function() {
//         "use strict";

//         function datePicker($parse) {
//             return {
//                 restrict: "A",
//                 link: function(scope, element, attrs) {
//                     var ngModel = $parse(attrs.ngModel);
//                     $(function() {
//                         element.datepicker({
//                             dateFormat: "M d, yy",
//                             onSelect: function(dateText) {
//                                 scope.$apply(function(scope) {
//                                     ngModel.assign(scope, dateText)
//                                 })
//                             }
//                         })
//                     })
//                 }
//             }
//         }
//         angular.module("app").directive("datePicker", datePicker), datePicker.$inejct = ["$parse"]
//     }(),
//     function() {
//         "use strict";

//         function expandingTextarea() {
//             return {
//                 restrict: "A",
//                 link: function(scope, element, attrs) {
//                     $(element).expandingTextarea(), scope.$watch(attrs.ngModel, function() {
//                         $(element).expandingTextarea("resize")
//                     })
//                 }
//             }
//         }
//         angular.module("app").directive("expandingTextarea", expandingTextarea)
//     }(),
//     function() {
//         "use strict";

//         function inputAmount() {
//             return {
//                 restrict: "A",
//                 template: '<div class="input-amount dropdown" ng-class="{\'is-percent\':!!isRate,\'with-selector\':hasSelector}"><div class="addon currency-sign">{{currency|currencySymbol}}</div><input class="form-control" type="number" step="any" autocomplete="off" tabindex="{{tabindex}}" ng-required="ngRequired" ng-model="value" ng-change="change()" /><div class="addon percent">%</div><div class="addon selector"><button type="button" class="btn dropdown-toggle"><span class="ion-chevron-down"></span></button></div><ul class="dropdown-menu dropdown-menu-right"><li ng-class="{active:!isRate}"><a href="#" ng-click="isRate=false;$event.preventDefault()">Flat ({{currency|currencySymbol}})</a></li><li ng-class="{active:isRate}"><a href="#" ng-click="isRate=true;$event.preventDefault()">Percent (%)</a></li></ul></div>',
//                 scope: {
//                     currency: "=",
//                     isRate: "=",
//                     tabindex: "=ngTabindex",
//                     value: "=ngModel",
//                     change: "=ngChange",
//                     ngRequired: "=?",
//                     hasSelector: "=?"
//                 },
//                 link: function($element) {
//                     $(".dropdown-toggle", $element).dropdown()
//                 }
//             }
//         }
//         angular.module("app").directive("inputAmount", inputAmount)
//     }(),
//     function() {
//         "use strict";

//         function currencyFormat(Invoiced, $window) {
//             return function(amount, currency) {
//                 return $window.currencyFormat(amount, currency, Invoiced.config.decimalSeparator, Invoiced.config.thousandsSeparator)
//             }
//         }
//         angular.module("app").filter("currencyFormat", currencyFormat), currencyFormat.$inject = ["Invoiced", "$window"]
//     }(),
//     function() {
//         "use strict";

//         function currencySymbol($window) {
//             return $window.currencySymbol
//         }
//         angular.module("app").filter("currencySymbol", currencySymbol), currencySymbol.$inject = ["$window"]
//     }(),
//     function() {
//         "use strict";

//         function firstline($window) {
//             return $window.firstline
//         }
//         angular.module("app").filter("firstline", firstline), firstline.$inject = ["$window"]
//     }(),
//     function() {
//         "use strict";

//         function formatMoney(Invoiced, $window) {
//             return function(amount) {
//                 return $window.formatMoney(amount, Invoiced.config.decimalSepartor, Invoiced.config.thousandsSeparator)
//             }
//         }
//         angular.module("app").filter("formatMoney", formatMoney), formatMoney.$inject = ["Invoiced", "$window"]
//     }(),
//     function() {
//         "use strict";

//         function nl2br($window) {
//             return $window.nl2br
//         }
//         angular.module("app").filter("nl2br", nl2br), nl2br.$inject = ["$window"]
//     }(),
//     function() {
//         "use strict";
//         Invoiced.config.currencies = {
//             aed: {
//                 name: "United Arab Emirates Dirham",
//                 symbol: "\u062f.\u0625"
//             },
//             afn: {
//                 name: "Afghanistan Afghani",
//                 symbol: "AFN"
//             },
//             all: {
//                 name: "Albania Lek",
//                 symbol: "Lek"
//             },
//             amd: {
//                 name: "Armenia Dram",
//                 symbol: "AMD"
//             },
//             ang: {
//                 name: "Netherlands Antilles Guilder",
//                 symbol: "\u0192"
//             },
//             aoa: {
//                 name: "Angola Kwanza",
//                 symbol: "Kz"
//             },
//             ars: {
//                 name: "Argentina Peso",
//                 symbol: "$"
//             },
//             aud: {
//                 name: "Australia Dollar",
//                 symbol: "$"
//             },
//             awg: {
//                 name: "Aruba Guilder",
//                 symbol: "\u0192"
//             },
//             azn: {
//                 name: "Azerbaijan New Manat",
//                 symbol: "\u043c\u0430\u043d"
//             },
//             bam: {
//                 name: "Bosnia and Herzegovina Convertible Marka",
//                 symbol: "KM"
//             },
//             bbd: {
//                 name: "Barbados Dollar",
//                 symbol: "$"
//             },
//             bdt: {
//                 name: "Bangladesh Taka",
//                 symbol: "Tk"
//             },
//             bgn: {
//                 name: "Bulgaria Lev",
//                 symbol: "\u043b\u0432"
//             },
//             bhd: {
//                 name: "Bahrain Dinar",
//                 symbol: "BHD"
//             },
//             bif: {
//                 name: "Burundi Franc",
//                 symbol: "BIF"
//             },
//             bmd: {
//                 name: "Bermuda Dollar",
//                 symbol: "$"
//             },
//             bnd: {
//                 name: "Brunei Darussalam Dollar",
//                 symbol: "$"
//             },
//             bob: {
//                 name: "Bolivia Boliviano",
//                 symbol: "$b"
//             },
//             brl: {
//                 name: "Brazil Real",
//                 symbol: "R$"
//             },
//             bsd: {
//                 name: "Bahamas Dollar",
//                 symbol: "$"
//             },
//             btc: {
//                 name: "Bitcoin",
//                 symbol: "BTC"
//             },
//             btn: {
//                 name: "Bhutan Ngultrum",
//                 symbol: "BTN"
//             },
//             bwp: {
//                 name: "Botswana Pula",
//                 symbol: "P"
//             },
//             byr: {
//                 name: "Belarus Ruble",
//                 symbol: "p."
//             },
//             bzd: {
//                 name: "Belize Dollar",
//                 symbol: "BZ$"
//             },
//             cad: {
//                 name: "Canada Dollar",
//                 symbol: "$"
//             },
//             cdf: {
//                 name: "Congo/Kinshasa Franc",
//                 symbol: "CDF"
//             },
//             chf: {
//                 name: "Switzerland Franc",
//                 symbol: "CHF"
//             },
//             clp: {
//                 name: "Chile Peso",
//                 symbol: "$"
//             },
//             cny: {
//                 name: "China Yuan Renminbi",
//                 symbol: "\xa5"
//             },
//             cop: {
//                 name: "Colombia Peso",
//                 symbol: "p."
//             },
//             crc: {
//                 name: "Costa Rica Colon",
//                 symbol: "\u20a1"
//             },
//             cuc: {
//                 name: "Cuba Convertible Peso",
//                 symbol: "CUC"
//             },
//             cup: {
//                 name: "Cuba Peso",
//                 symbol: "\u20b1"
//             },
//             cve: {
//                 name: "Cape Verde Escudo",
//                 symbol: "CVE"
//             },
//             czk: {
//                 name: "Czech ReKoruna",
//                 symbol: "K\u010d"
//             },
//             djf: {
//                 name: "Djibouti Franc",
//                 symbol: "CHF"
//             },
//             dkk: {
//                 name: "Denmark Krone",
//                 symbol: "kr"
//             },
//             dop: {
//                 name: "Dominican RePeso",
//                 symbol: "RD$"
//             },
//             dzd: {
//                 name: "Algeria Dinar",
//                 symbol: "DZD"
//             },
//             egp: {
//                 name: "Egypt Pound",
//                 symbol: "\xa3"
//             },
//             ern: {
//                 name: "Eritrea Nakfa",
//                 symbol: "ERN"
//             },
//             etb: {
//                 name: "Ethiopia Birr",
//                 symbol: "ETB"
//             },
//             eur: {
//                 name: "Euro Member Countries",
//                 symbol: "\u20ac"
//             },
//             fjd: {
//                 name: "Fiji Dollar",
//                 symbol: "$"
//             },
//             fkp: {
//                 name: "Falkland Islands (Malvinas) Pound",
//                 symbol: "\xa3"
//             },
//             gbp: {
//                 name: "United Kingdom Pound",
//                 symbol: "\xa3"
//             },
//             gel: {
//                 name: "Georgia Lari",
//                 symbol: "GEL"
//             },
//             ggp: {
//                 name: "Guernsey Pound",
//                 symbol: "\xa3"
//             },
//             ghs: {
//                 name: "Ghana Cedi",
//                 symbol: "GH\xa2"
//             },
//             gip: {
//                 name: "Gibraltar Pound",
//                 symbol: "\xa3"
//             },
//             gmd: {
//                 name: "Gambia Dalasi",
//                 symbol: "GMD"
//             },
//             gnf: {
//                 name: "Guinea Franc",
//                 symbol: "GNF"
//             },
//             gtq: {
//                 name: "Guatemala Quetzal",
//                 symbol: "Q"
//             },
//             gyd: {
//                 name: "Guyana Dollar",
//                 symbol: "$"
//             },
//             hkd: {
//                 name: "Hong Kong Dollar",
//                 symbol: "HK$"
//             },
//             hnl: {
//                 name: "Honduras Lempira",
//                 symbol: "L"
//             },
//             hrk: {
//                 name: "Croatia Kuna",
//                 symbol: "kn"
//             },
//             htg: {
//                 name: "Haiti Gourde",
//                 symbol: "HTG"
//             },
//             huf: {
//                 name: "Hungary Forint",
//                 symbol: "Ft"
//             },
//             idr: {
//                 name: "Indonesia Rupiah",
//                 symbol: "Rp"
//             },
//             ils: {
//                 name: "Israel Shekel",
//                 symbol: "\u20aa"
//             },
//             imp: {
//                 name: "Isle of Man Pound",
//                 symbol: "\xa3"
//             },
//             inr: {
//                 name: "India Rupee",
//                 symbol: "Rs"
//             },
//             iqd: {
//                 name: "Iraq Dinar",
//                 symbol: "IQD"
//             },
//             irr: {
//                 name: "Iran Rial",
//                 symbol: "IRR"
//             },
//             isk: {
//                 name: "Iceland Krona",
//                 symbol: "kr"
//             },
//             jep: {
//                 name: "Jersey Pound",
//                 symbol: "\xa3"
//             },
//             jmd: {
//                 name: "Jamaica Dollar",
//                 symbol: "J$"
//             },
//             jod: {
//                 name: "Jordan Dinar",
//                 symbol: "JOD"
//             },
//             jpy: {
//                 name: "Japan Yen",
//                 symbol: "\xa5"
//             },
//             kes: {
//                 name: "Kenya Shilling",
//                 symbol: "KSh"
//             },
//             kgs: {
//                 name: "Kyrgyzstan Som",
//                 symbol: "\u043b\u0432"
//             },
//             khr: {
//                 name: "Cambodia Riel",
//                 symbol: "\u17db"
//             },
//             kmf: {
//                 name: "Comoros Franc",
//                 symbol: "KMF"
//             },
//             kpw: {
//                 name: "Korea (North) Won",
//                 symbol: "\u20a9"
//             },
//             krw: {
//                 name: "Korea (South) Won",
//                 symbol: "\u20a9"
//             },
//             kwd: {
//                 name: "Kuwait Dinar",
//                 symbol: "\u0643"
//             },
//             kyd: {
//                 name: "Cayman Islands Dollar",
//                 symbol: "$"
//             },
//             kzt: {
//                 name: "Kazakhstan Tenge",
//                 symbol: "\u043b\u0432"
//             },
//             lak: {
//                 name: "Laos Kip",
//                 symbol: "\u20ad"
//             },
//             lbp: {
//                 name: "Lebanon Pound",
//                 symbol: "\xa3"
//             },
//             lkr: {
//                 name: "Sri Lanka Rupee",
//                 symbol: "Rs"
//             },
//             lrd: {
//                 name: "Liberia Dollar",
//                 symbol: "$"
//             },
//             lsl: {
//                 name: "Lesotho Loti",
//                 symbol: "LSL"
//             },
//             ltl: {
//                 name: "Lithuania Litas",
//                 symbol: "Lt"
//             },
//             lvl: {
//                 name: "Latvia Lat",
//                 symbol: "Ls"
//             },
//             lyd: {
//                 name: "Libya Dinar",
//                 symbol: "LD"
//             },
//             mad: {
//                 name: "Morocco Dirham",
//                 symbol: "MAD"
//             },
//             mdl: {
//                 name: "Moldova Leu",
//                 symbol: "MDL"
//             },
//             mga: {
//                 name: "Madagascar Ariary",
//                 symbol: "MGA"
//             },
//             mkd: {
//                 name: "Macedonia Denar",
//                 symbol: "\u0434\u0435\u043d"
//             },
//             mmk: {
//                 name: "Myanmar (Burma) Kyat",
//                 symbol: "MMK"
//             },
//             mnt: {
//                 name: "Mongolia Tughrik",
//                 symbol: "\u20ae"
//             },
//             mop: {
//                 name: "Macau Pataca",
//                 symbol: "MOP"
//             },
//             mro: {
//                 name: "Mauritania Ouguiya",
//                 symbol: "MRO"
//             },
//             mur: {
//                 name: "Mauritius Rupee",
//                 symbol: "Rs"
//             },
//             mvr: {
//                 name: "Maldives (Maldive Islands) Rufiyaa",
//                 symbol: "MVR"
//             },
//             mwk: {
//                 name: "Malawi Kwacha",
//                 symbol: "MWK"
//             },
//             mxn: {
//                 name: "Mexico Peso",
//                 symbol: "$"
//             },
//             myr: {
//                 name: "Malaysia Ringgit",
//                 symbol: "RM"
//             },
//             mzn: {
//                 name: "Mozambique Metical",
//                 symbol: "MT"
//             },
//             nad: {
//                 name: "Namibia Dollar",
//                 symbol: "N$"
//             },
//             ngn: {
//                 name: "Nigeria Naira",
//                 symbol: "\u20a6"
//             },
//             nio: {
//                 name: "Nicaragua Cordoba",
//                 symbol: "C$"
//             },
//             nok: {
//                 name: "Norway Krone",
//                 symbol: "kr"
//             },
//             npr: {
//                 name: "Nepal Rupee",
//                 symbol: "Rs"
//             },
//             nzd: {
//                 name: "New Zealand Dollar",
//                 symbol: "$"
//             },
//             omr: {
//                 name: "Oman Rial",
//                 symbol: "OMR"
//             },
//             pab: {
//                 name: "Panama Balboa",
//                 symbol: "B/."
//             },
//             pen: {
//                 name: "Peru Nuevo Sol",
//                 symbol: "S/."
//             },
//             pgk: {
//                 name: "Papua New Guinea Kina",
//                 symbol: "PGK"
//             },
//             php: {
//                 name: "Philippines Peso",
//                 symbol: "\u20b1"
//             },
//             pkr: {
//                 name: "Pakistan Rupee",
//                 symbol: "Rs"
//             },
//             pln: {
//                 name: "Poland Zloty",
//                 symbol: "z\u0142"
//             },
//             pyg: {
//                 name: "Paraguay Guarani",
//                 symbol: "Gs"
//             },
//             qar: {
//                 name: "Qatar Riyal",
//                 symbol: "QAR"
//             },
//             ron: {
//                 name: "Romania New Leu",
//                 symbol: "lei"
//             },
//             rsd: {
//                 name: "Serbia Dinar",
//                 symbol: "\u0414\u0438\u043d."
//             },
//             rub: {
//                 name: "Russia Ruble",
//                 symbol: "\u0440\u0443\u0431"
//             },
//             rwf: {
//                 name: "Rwanda Franc",
//                 symbol: "RWF"
//             },
//             sar: {
//                 name: "Saudi Arabia Riyal",
//                 symbol: "SAR"
//             },
//             sbd: {
//                 name: "Solomon Islands Dollar",
//                 symbol: "$"
//             },
//             scr: {
//                 name: "Seychelles Rupee",
//                 symbol: "Rs"
//             },
//             sdg: {
//                 name: "Sudan Pound",
//                 symbol: "SDG"
//             },
//             sek: {
//                 name: "Sweden Krona",
//                 symbol: "kr"
//             },
//             sgd: {
//                 name: "Singapore Dollar",
//                 symbol: "$"
//             },
//             shp: {
//                 name: "Saint Helena Pound",
//                 symbol: "\xa3"
//             },
//             sll: {
//                 name: "Sierra Leone Leone",
//                 symbol: "SLL"
//             },
//             sos: {
//                 name: "Somalia Shilling",
//                 symbol: "S"
//             },
//             spl: {
//                 name: "Seborga Luigino",
//                 symbol: "SPL"
//             },
//             srd: {
//                 name: "Suriname Dollar",
//                 symbol: "$"
//             },
//             std: {
//                 name: "S\xe3o Tom\xe9 and Pr\xedncipe Dobra",
//                 symbol: "STD"
//             },
//             svc: {
//                 name: "El Salvador Colon",
//                 symbol: "$"
//             },
//             syp: {
//                 name: "Syria Pound",
//                 symbol: "\xa3"
//             },
//             szl: {
//                 name: "Swaziland Lilangeni",
//                 symbol: "SZL"
//             },
//             thb: {
//                 name: "Thailand Baht",
//                 symbol: "\u0e3f"
//             },
//             tjs: {
//                 name: "Tajikistan Somoni",
//                 symbol: "TJS"
//             },
//             tmt: {
//                 name: "Turkmenistan Manat",
//                 symbol: "TMT"
//             },
//             tnd: {
//                 name: "Tunisia Dinar",
//                 symbol: "DT"
//             },
//             top: {
//                 name: "Tonga Paanga",
//                 symbol: "TOP"
//             },
//             try: {
//                 name: "Turkey Lira",
//                 symbol: "TRY"
//             },
//             ttd: {
//                 name: "Trinidad and Tobago Dollar",
//                 symbol: "TT$"
//             },
//             tvd: {
//                 name: "Tuvalu Dollar",
//                 symbol: "$"
//             },
//             twd: {
//                 name: "Taiwan New Dollar",
//                 symbol: "NT$"
//             },
//             tzs: {
//                 name: "Tanzania Shilling",
//                 symbol: "TSh"
//             },
//             uah: {
//                 name: "Ukraine Hryvna",
//                 symbol: "\u20b4"
//             },
//             ugx: {
//                 name: "Uganda Shilling",
//                 symbol: "USh"
//             },
//             usd: {
//                 name: "United States Dollar",
//                 symbol: "$"
//             },
//             uyu: {
//                 name: "Uruguay Peso",
//                 symbol: "$U"
//             },
//             uzs: {
//                 name: "Uzbekistan Som",
//                 symbol: "\u043b\u0432"
//             },
//             vef: {
//                 name: "Venezuela Bolivar",
//                 symbol: "Bs"
//             },
//             vnd: {
//                 name: "Viet Nam Dong",
//                 symbol: "\u20ab"
//             },
//             vuv: {
//                 name: "Vanuatu Vatu",
//                 symbol: "VUV"
//             },
//             wst: {
//                 name: "Samoa Tala",
//                 symbol: "WST"
//             },
//             xaf: {
//                 name: "Central African CFA Franc BEAC",
//                 symbol: "XAF"
//             },
//             xcd: {
//                 name: "East Caribbean Dollar",
//                 symbol: "$"
//             },
//             xdr: {
//                 name: "International Monetary Fund (IMF) Special Drawing Rights",
//                 symbol: "XDR"
//             },
//             xof: {
//                 name: "Communaut\xe9 Financi\xe8re Africaine (BCEAO) Franc",
//                 symbol: "XOF"
//             },
//             xpf: {
//                 name: "Comptoirs Fran\xe7ais du Pacifique (CFP) Franc",
//                 symbol: "XPF"
//             },
//             yer: {
//                 name: "Yemen Rial",
//                 symbol: "YER"
//             },
//             zar: {
//                 name: "South Africa Rand",
//                 symbol: "R"
//             },
//             zwd: {
//                 name: "Zimbabwe Dollar",
//                 symbol: "Z$"
//             }
//         }, Invoiced.config.timezones = ["Africa/Abidjan", "Africa/Accra", "Africa/Addis_Ababa", "Africa/Algiers", "Africa/Asmara", "Africa/Bamako", "Africa/Bangui", "Africa/Banjul", "Africa/Bissau", "Africa/Blantyre", "Africa/Brazzaville", "Africa/Bujumbura", "Africa/Cairo", "Africa/Casablanca", "Africa/Ceuta", "Africa/Conakry", "Africa/Dakar", "Africa/Dar_es_Salaam", "Africa/Djibouti", "Africa/Douala", "Africa/El_Aaiun", "Africa/Freetown", "Africa/Gaborone", "Africa/Harare", "Africa/Johannesburg", "Africa/Juba", "Africa/Kampala", "Africa/Khartoum", "Africa/Kigali", "Africa/Kinshasa", "Africa/Lagos", "Africa/Libreville", "Africa/Lome", "Africa/Luanda", "Africa/Lubumbashi", "Africa/Lusaka", "Africa/Malabo", "Africa/Maputo", "Africa/Maseru", "Africa/Mbabane", "Africa/Mogadishu", "Africa/Monrovia", "Africa/Nairobi", "Africa/Ndjamena", "Africa/Niamey", "Africa/Nouakchott", "Africa/Ouagadougou", "Africa/Porto-Novo", "Africa/Sao_Tome", "Africa/Tripoli", "Africa/Tunis", "Africa/Windhoek", "America/Adak", "America/Anchorage", "America/Anguilla", "America/Antigua", "America/Araguaina", "America/Argentina/Buenos_Aires", "America/Argentina/Catamarca", "America/Argentina/Cordoba", "America/Argentina/Jujuy", "America/Argentina/La_Rioja", "America/Argentina/Mendoza", "America/Argentina/Rio_Gallegos", "America/Argentina/Salta", "America/Argentina/San_Juan", "America/Argentina/San_Luis", "America/Argentina/Tucuman", "America/Argentina/Ushuaia", "America/Aruba", "America/Asuncion", "America/Atikokan", "America/Bahia", "America/Bahia_Banderas", "America/Barbados", "America/Belem", "America/Belize", "America/Blanc-Sablon", "America/Boa_Vista", "America/Bogota", "America/Boise", "America/Cambridge_Bay", "America/Campo_Grande", "America/Cancun", "America/Caracas", "America/Cayenne", "America/Cayman", "America/Chicago", "America/Chihuahua", "America/Costa_Rica", "America/Creston", "America/Cuiaba", "America/Curacao", "America/Danmarkshavn", "America/Dawson", "America/Dawson_Creek", "America/Denver", "America/Detroit", "America/Dominica", "America/Edmonton", "America/Eirunepe", "America/El_Salvador", "America/Fort_Nelson", "America/Fortaleza", "America/Glace_Bay", "America/Godthab", "America/Goose_Bay", "America/Grand_Turk", "America/Grenada", "America/Guadeloupe", "America/Guatemala", "America/Guayaquil", "America/Guyana", "America/Halifax", "America/Havana", "America/Hermosillo", "America/Indiana/Indianapolis", "America/Indiana/Knox", "America/Indiana/Marengo", "America/Indiana/Petersburg", "America/Indiana/Tell_City", "America/Indiana/Vevay", "America/Indiana/Vincennes", "America/Indiana/Winamac", "America/Inuvik", "America/Iqaluit", "America/Jamaica", "America/Juneau", "America/Kentucky/Louisville", "America/Kentucky/Monticello", "America/Kralendijk", "America/La_Paz", "America/Lima", "America/Los_Angeles", "America/Lower_Princes", "America/Maceio", "America/Managua", "America/Manaus", "America/Marigot", "America/Martinique", "America/Matamoros", "America/Mazatlan", "America/Menominee", "America/Merida", "America/Metlakatla", "America/Mexico_City", "America/Miquelon", "America/Moncton", "America/Monterrey", "America/Montevideo", "America/Montserrat", "America/Nassau", "America/New_York", "America/Nipigon", "America/Nome", "America/Noronha", "America/North_Dakota/Beulah", "America/North_Dakota/Center", "America/North_Dakota/New_Salem", "America/Ojinaga", "America/Panama", "America/Pangnirtung", "America/Paramaribo", "America/Phoenix", "America/Port-au-Prince", "America/Port_of_Spain", "America/Porto_Velho", "America/Puerto_Rico", "America/Rainy_River", "America/Rankin_Inlet", "America/Recife", "America/Regina", "America/Resolute", "America/Rio_Branco", "America/Santarem", "America/Santiago", "America/Santo_Domingo", "America/Sao_Paulo", "America/Scoresbysund", "America/Sitka", "America/St_Barthelemy", "America/St_Johns", "America/St_Kitts", "America/St_Lucia", "America/St_Thomas", "America/St_Vincent", "America/Swift_Current", "America/Tegucigalpa", "America/Thule", "America/Thunder_Bay", "America/Tijuana", "America/Toronto", "America/Tortola", "America/Vancouver", "America/Whitehorse", "America/Winnipeg", "America/Yakutat", "America/Yellowknife", "Antarctica/Casey", "Antarctica/Davis", "Antarctica/DumontDUrville", "Antarctica/Macquarie", "Antarctica/Mawson", "Antarctica/McMurdo", "Antarctica/Palmer", "Antarctica/Rothera", "Antarctica/Syowa", "Antarctica/Troll", "Antarctica/Vostok", "Arctic/Longyearbyen", "Asia/Aden", "Asia/Almaty", "Asia/Amman", "Asia/Anadyr", "Asia/Aqtau", "Asia/Aqtobe", "Asia/Ashgabat", "Asia/Baghdad", "Asia/Bahrain", "Asia/Baku", "Asia/Bangkok", "Asia/Barnaul", "Asia/Beirut", "Asia/Bishkek", "Asia/Brunei", "Asia/Chita", "Asia/Choibalsan", "Asia/Colombo", "Asia/Damascus", "Asia/Dhaka", "Asia/Dili", "Asia/Dubai", "Asia/Dushanbe", "Asia/Gaza", "Asia/Hebron", "Asia/Ho_Chi_Minh", "Asia/Hong_Kong", "Asia/Hovd", "Asia/Irkutsk", "Asia/Jakarta", "Asia/Jayapura", "Asia/Jerusalem", "Asia/Kabul", "Asia/Kamchatka", "Asia/Karachi", "Asia/Kathmandu", "Asia/Khandyga", "Asia/Kolkata", "Asia/Krasnoyarsk", "Asia/Kuala_Lumpur", "Asia/Kuching", "Asia/Kuwait", "Asia/Macau", "Asia/Magadan", "Asia/Makassar", "Asia/Manila", "Asia/Muscat", "Asia/Nicosia", "Asia/Novokuznetsk", "Asia/Novosibirsk", "Asia/Omsk", "Asia/Oral", "Asia/Phnom_Penh", "Asia/Pontianak", "Asia/Pyongyang", "Asia/Qatar", "Asia/Qyzylorda", "Asia/Rangoon", "Asia/Riyadh", "Asia/Sakhalin", "Asia/Samarkand", "Asia/Seoul", "Asia/Shanghai", "Asia/Singapore", "Asia/Srednekolymsk", "Asia/Taipei", "Asia/Tashkent", "Asia/Tbilisi", "Asia/Tehran", "Asia/Thimphu", "Asia/Tokyo", "Asia/Tomsk", "Asia/Ulaanbaatar", "Asia/Urumqi", "Asia/Ust-Nera", "Asia/Vientiane", "Asia/Vladivostok", "Asia/Yakutsk", "Asia/Yekaterinburg", "Asia/Yerevan", "Atlantic/Azores", "Atlantic/Bermuda", "Atlantic/Canary", "Atlantic/Cape_Verde", "Atlantic/Faroe", "Atlantic/Madeira", "Atlantic/Reykjavik", "Atlantic/South_Georgia", "Atlantic/St_Helena", "Atlantic/Stanley", "Australia/Adelaide", "Australia/Brisbane", "Australia/Broken_Hill", "Australia/Currie", "Australia/Darwin", "Australia/Eucla", "Australia/Hobart", "Australia/Lindeman", "Australia/Lord_Howe", "Australia/Melbourne", "Australia/Perth", "Australia/Sydney", "Europe/Amsterdam", "Europe/Andorra", "Europe/Astrakhan", "Europe/Athens", "Europe/Belgrade", "Europe/Berlin", "Europe/Bratislava", "Europe/Brussels", "Europe/Bucharest", "Europe/Budapest", "Europe/Busingen", "Europe/Chisinau", "Europe/Copenhagen", "Europe/Dublin", "Europe/Gibraltar", "Europe/Guernsey", "Europe/Helsinki", "Europe/Isle_of_Man", "Europe/Istanbul", "Europe/Jersey", "Europe/Kaliningrad", "Europe/Kiev", "Europe/Kirov", "Europe/Lisbon", "Europe/Ljubljana", "Europe/London", "Europe/Luxembourg", "Europe/Madrid", "Europe/Malta", "Europe/Mariehamn", "Europe/Minsk", "Europe/Monaco", "Europe/Moscow", "Europe/Oslo", "Europe/Paris", "Europe/Podgorica", "Europe/Prague", "Europe/Riga", "Europe/Rome", "Europe/Samara", "Europe/San_Marino", "Europe/Sarajevo", "Europe/Simferopol", "Europe/Skopje", "Europe/Sofia", "Europe/Stockholm", "Europe/Tallinn", "Europe/Tirane", "Europe/Ulyanovsk", "Europe/Uzhgorod", "Europe/Vaduz", "Europe/Vatican", "Europe/Vienna", "Europe/Vilnius", "Europe/Volgograd", "Europe/Warsaw", "Europe/Zagreb", "Europe/Zaporozhye", "Europe/Zurich", "Indian/Antananarivo", "Indian/Chagos", "Indian/Christmas", "Indian/Cocos", "Indian/Comoro", "Indian/Kerguelen", "Indian/Mahe", "Indian/Maldives", "Indian/Mauritius", "Indian/Mayotte", "Indian/Reunion", "Pacific/Apia", "Pacific/Auckland", "Pacific/Bougainville", "Pacific/Chatham", "Pacific/Chuuk", "Pacific/Easter", "Pacific/Efate", "Pacific/Enderbury", "Pacific/Fakaofo", "Pacific/Fiji", "Pacific/Funafuti", "Pacific/Galapagos", "Pacific/Gambier", "Pacific/Guadalcanal", "Pacific/Guam", "Pacific/Honolulu", "Pacific/Johnston", "Pacific/Kiritimati", "Pacific/Kosrae", "Pacific/Kwajalein", "Pacific/Majuro", "Pacific/Marquesas", "Pacific/Midway", "Pacific/Nauru", "Pacific/Niue", "Pacific/Norfolk", "Pacific/Noumea", "Pacific/Pago_Pago", "Pacific/Palau", "Pacific/Pitcairn", "Pacific/Pohnpei", "Pacific/Port_Moresby", "Pacific/Rarotonga", "Pacific/Saipan", "Pacific/Tahiti", "Pacific/Tarawa", "Pacific/Tongatapu", "Pacific/Wake", "Pacific/Wallis", "UTC"]
//     }.call(this),
//     function() {
//         "use strict";

//         function EmailService(lss) {
//             var Email = function(obj) {
//                 angular.extend(this, obj)
//             };
//             Email.default = function() {
//                 if (!_default) {
//                     var json = lss.get("defaultEmail") || "{}";
//                     _default = angular.copy(blankEmail), angular.extend(_default, angular.fromJson(json))
//                 }
//                 return _default
//             }, Email.new = function() {
//                 return new Email(angular.copy(this.default()))
//             }, Email.prototype.makeDefault = function() {
//                 var newDefault = angular.copy(blankEmail),
//                     self = this;
//                 return angular.forEach(defaultProperties, function(property) {
//                     newDefault[property] = self[property]
//                 }), _default = newDefault, lss.add("defaultEmail", angular.toJson(newDefault))
//             }, Email.prototype.isDefault = function() {
//                 var email = this,
//                     theDefault = Email.default(),
//                     isDefault = !0;
//                 return angular.forEach(defaultProperties, function(property) {
//                     var defaultValue = theDefault[property],
//                         emailValue = email[property];
//                     "object" == typeof defaultValue && null !== defaultValue ? angular.equals(defaultValue, emailValue) || (isDefault = !1) : defaultValue === emailValue || null === defaultValue && "" === emailValue || (isDefault = !1)
//                 }), isDefault
//             };
//             var _default = null,
//                 blankEmail = {
//                     to: "",
//                     to_name: "",
//                     from: "",
//                     from_name: "",
//                     message: "",
//                     paypal: !1,
//                     venmo: !1,
//                     square_cash: !1,
//                     square_cashtag: ""
//                 },
//                 defaultProperties = ["from", "message", "paypal", "venmo", "square_cash", "square_cashtag"];
//             return Email
//         }
//         angular.module("app").factory("Email", EmailService), EmailService.$inject = ["localStorageService"]
//     }(),
//     function() {
//         "use strict";

//         function InvoiceService(lss, $window, Invoiced, Logo) {
//             function keyForID(id) {
//                 return "invoice-" + id
//             }

//             function serialize(obj) {
//                 return obj = angular.copy(obj), obj.logo && !obj.logo_hash && (obj.logo_hash = Logo.store(obj.logo)), delete obj.logo, angular.toJson(obj)
//             }

//             function deserialize(str) {
//                 var obj = "object" == typeof str ? str : angular.fromJson(str);
//                 return obj.logo_hash && (obj.logo = Logo.retrieve(obj.logo_hash)), migrateInvoice(obj)
//             }

//             function isEmpty(invoice) {
//                 return invoice.draft && !invoice.to && !invoice.total
//             }

//             function migrateInvoice(invoice) {
//                 return "undefined" == typeof invoice.version && (invoice.version = 1), invoice = angular.extend(angular.copy($window.defaultInvoice), invoice), invoice.version === $window.defaultInvoice.version ? invoice : (3 === invoice.version ? migrateInvoiceV3(invoice) : 2 === invoice.version ? migrateInvoiceV2(invoice) : 1 === invoice.version && migrateInvoiceV1(invoice), invoice.version++, migrateInvoice(invoice))
//             }

//             function migrateInvoiceV3(invoice) {
//                 angular.forEach(["discounts", "tax", "shipping"], function(type) {
//                     "0" == invoice.fields[type] ? invoice.fields[type] = !1 : "1" == invoice.fields[type] && (invoice.fields[type] = !0)
//                 })
//             }

//             function migrateInvoiceV2(invoice) {
//                 invoice.currency = invoice.currency.toLowerCase(), "/img/default-invoice-logo.png" == invoice.logo && delete invoice.logo
//             }

//             function migrateInvoiceV1(invoice) {
//                 "img/default-invoice-logo.png" === invoice.logo && delete invoice.logo;
//                 var deprecated = {
//                     invoice_header: "header",
//                     invoice_no_title: "invoice_number_title",
//                     invoice_no: "number",
//                     description_header: "item_header",
//                     rate_header: "unit_cost_header"
//                 };
//                 angular.forEach(deprecated, function(_new, _old) {
//                     "undefined" != typeof invoice[_old] && (invoice[_new] = invoice[_old], delete invoice[_old])
//                 }), angular.forEach(invoice.items, function(item) {
//                     var deprecated2 = {
//                         qty: "quantity",
//                         rate: "unit_cost",
//                         description: "name"
//                     };
//                     angular.forEach(deprecated2, function(_new, _old) {
//                         "undefined" != typeof item[_old] && (item[_new] = item[_old], delete item[_old])
//                     }), "" === item.quantity && (item.quantity = 1), item.quantity = parseFloat(item.quantity), item.unit_cost = parseFloat(item.unit_cost), item.description = null
//                 }), invoice.currency = invoice.currency.toLowerCase(), "undefined" == typeof Invoiced.config.currencies[invoice.currency] && (invoice.currency = "usd"), "undefined" == typeof invoice.fields && (invoice.fields = {
//                     discounts: 0,
//                     tax: "%",
//                     shipping: 0
//                 }), "undefined" != typeof invoice.tax_format && (invoice.fields.tax = invoice.tax_format, delete invoice.tax_format), "undefined" == typeof invoice.fields.discounts && (invoice.fields.discounts = 0)
//             }
//             var Invoice = function(obj) {
//                 angular.extend(this, obj), this.id || (this.id = this.number = Invoice.getNextID(), this.addLineItem()), this.calculate()
//             };
//             Invoice.default = function() {
//                 if (!_default) {
//                     var json = lss.get("defaultInvoice") || {};
//                     _default = deserialize(json)
//                 }
//                 return _default
//             }, Invoice.new = function() {
//                 var params = angular.copy(this.default());
//                 return params.draft = !0, new Invoice(params)
//             }, Invoice.find = function(id) {
//                 if (id < 1 || isNaN(id)) return !1;
//                 if ("undefined" != typeof cache[id]) return cache[id];
//                 var json = lss.get(keyForID(id));
//                 if (json) {
//                     var invoice = new Invoice(deserialize(json));
//                     return cache[id] = invoice, invoice
//                 }
//                 return !1
//             }, Invoice.findAll = function() {
//                 var json = lss.get("invoicesInfo");
//                 if (json) {
//                     var invoicesInfo = angular.fromJson(json),
//                         invoices = [],
//                         ids = [],
//                         self = this;
//                     return angular.forEach(invoicesInfo.ids, function(id) {
//                         var invoice = self.find(id);
//                         invoice && !isEmpty(invoice) && (invoices.push(invoice), ids.push(id))
//                     }), angular.equals(ids, invoicesInfo.ids) || (invoicesInfo.ids = ids, lss.add("invoicesInfo", angular.toJson(invoicesInfo))), invoices.reverse()
//                 }
//                 return []
//             }, Invoice.getLatestID = function() {
//                 var json = lss.get("invoicesInfo");
//                 if (json) {
//                     var info = angular.fromJson(json),
//                         id = Math.max.apply(Math, info.ids);
//                     return !("undefined" == typeof id || isNaN(id) || id < 1) && parseInt(id)
//                 }
//                 return !1
//             }, Invoice.getNextID = function() {
//                 return this.getLatestID() + 1
//             }, Invoice.setLastInvoice = function(invoice) {
//                 return lss.add("lastInvoiceID", invoice.id)
//             }, Invoice.getLastInvoice = function() {
//                 return this.find(lss.get("lastInvoiceID"))
//             }, Invoice.deleteAll = function() {
//                 if (lss.clearAll()) return Logo.clear(), _default = null, cache = {}, !0
//             }, Invoice.totalInvoices = function() {
//                 var json = lss.get("invoicesInfo");
//                 if (json) {
//                     var info = angular.fromJson(json);
//                     return info.ids.length
//                 }
//                 return 0
//             }, Invoice.prototype.addLineItem = function() {
//                 this.items.push({
//                     quantity: 1,
//                     name: "",
//                     description: null,
//                     unit_cost: 0,
//                     amount: 0
//                 })
//             }, Invoice.prototype.deleteLineItem = function(item) {
//                 if (1 != this.items.length)
//                     for (var i in this.items)
//                         if (this.items[i].$$hashKey == item.$$hashKey) {
//                             this.items.splice(i, 1);
//                             break
//                         }
//             }, Invoice.prototype.setLogo = function(logo) {
//                 this.logo = logo, delete this.logo_hash
//             }, Invoice.prototype.removeLogo = function() {
//                 this.logo = null, delete this.logo_hash
//             }, Invoice.prototype.calculate = function() {
//                 var invoice = this,
//                     total = 0;
//                 angular.forEach(invoice.items, function(item) {
//                     var qty = item.quantity,
//                         rate = parseFloat($window.parseFormattedNumber("" + item.unit_cost, Invoiced.config.decimalSeparator, Invoiced.config.thousandsSeparator));
//                     item.amount = qty * rate, isNaN(item.amount) && (item.amount = 0), total += item.amount
//                 }), invoice.subtotal = total;
//                 var discounts = parseFloat(invoice.discounts);
//                 isNaN(discounts) && (discounts = 0), "%" == invoice.fields.discounts ? discounts = total * discounts / 100 : invoice.fields.discounts && "0" !== invoice.fields.discounts || (discounts = 0);
//                 var tax = parseFloat(invoice.tax);
//                 isNaN(tax) && (tax = 0), "%" == invoice.fields.tax ? tax = (total - discounts) * tax / 100 : invoice.fields.tax && "0" !== invoice.fields.tax || (tax = 0);
//                 var shipping = parseFloat(invoice.shipping);
//                 (isNaN(shipping) || "1" != invoice.fields.shipping) && (shipping = 0), total = parseFloat(total) - parseFloat(discounts) + parseFloat(tax) + parseFloat(shipping), invoice.total = parseFloat(total);
//                 var amount_paid = parseFloat(invoice.amount_paid);
//                 isNaN(amount_paid) && (amount_paid = 0);
//                 var balance_due = invoice.total - parseFloat(amount_paid);
//                 invoice.balance = parseFloat(balance_due)
//             }, Invoice.prototype.save = function() {
//                 if (lss.add(keyForID(this.id), serialize(this))) {
//                     cache[this.id] = this;
//                     var invoicesInfo = {
//                             ids: []
//                         },
//                         json = lss.get("invoicesInfo");
//                     json && (invoicesInfo = angular.fromJson(json));
//                     var found = !1;
//                     for (var i in invoicesInfo.ids)
//                         if (invoicesInfo.ids[i] == this.id) {
//                             found = !0;
//                             break
//                         }
//                     return found || invoicesInfo.ids.push(this.id), lss.add("invoicesInfo", angular.toJson(invoicesInfo))
//                 }
//                 return !1
//             }, Invoice.prototype.makeDefault = function() {
//                 var newDefault = angular.copy($window.defaultInvoice),
//                     self = this;
//                 angular.forEach(defaultProperties, function(property) {
//                     newDefault[property] = angular.copy(self[property])
//                 }), _default = newDefault, lss.add("defaultInvoice", serialize(newDefault))
//             }, Invoice.prototype.isDefault = function() {
//                 var invoice = this,
//                     theDefault = Invoice.default(),
//                     isDefault = !0;
//                 return angular.forEach(defaultProperties, function(property) {
//                     var defaultValue = theDefault[property],
//                         invoiceValue = invoice[property];
//                     "object" == typeof defaultValue && null !== defaultValue ? angular.equals(defaultValue, invoiceValue) || (isDefault = !1) : defaultValue === invoiceValue || null === defaultValue && "" === invoiceValue || (isDefault = !1)
//                 }), isDefault
//             }, Invoice.prototype.delete = function() {
//                 if (lss.remove(keyForID(this.id))) {
//                     delete cache[this.id];
//                     var json = lss.get("invoicesInfo");
//                     if (json) {
//                         var invoicesInfo = angular.fromJson(json);
//                         for (var i in invoicesInfo.ids)
//                             if (invoicesInfo.ids[i] == this.id) {
//                                 invoicesInfo.ids.splice(i, 1);
//                                 break
//                             }
//                         lss.add("invoicesInfo", angular.toJson(invoicesInfo))
//                     }
//                     return !0
//                 }
//             };
//             var defaultProperties = ["currency", "fields", "logo", "from", "to_title", "header", "date_title", "due_date_title", "item_header", "quantity_header", "unit_cost_header", "amount_header", "subtotal_title", "discounts_title", "tax_title", "shipping_title", "total_title", "amount_paid_title", "balance_title", "terms_title", "terms", "notes_title", "notes"],
//                 _default = null,
//                 cache = {};
//             return Invoice
//         }
//         angular.module("app").factory("Invoice", InvoiceService), InvoiceService.$inject = ["localStorageService", "$window", "Invoiced", "Logo"]
//     }(),
//     function() {
//         "use strict";

//         function LeavePageWarning($window, $rootScope) {
//             var _blockers = 0;
//             return {
//                 block: function() {
//                     return _blockers++, $($window).off("beforeunload").bind("beforeunload", function() {
//                         return $rootScope.$broadcast("leavePageWarning"), "Are you sure you want to leave?"
//                     }), this
//                 },
//                 unblock: function() {
//                     return _blockers--, _blockers = Math.max(0, _blockers), 0 === _blockers && $($window).off("beforeunload"), this
//                 },
//                 canLeave: function() {
//                     return 0 === _blockers
//                 }
//             }
//         }
//         angular.module("app").factory("LeavePageWarning", LeavePageWarning), LeavePageWarning.$inject = ["$window", "$rootScope"]
//     }(),
//     function() {
//         "use strict";

//         function LogoService(lss, LZString, md5) {
//             var Logo = {},
//                 cached = {};
//             Logo.store = function(logo) {
//                 var hash = md5.hash(logo),
//                     k = key(hash);
//                 if ("undefined" == typeof cached[hash] && !lss.get(k)) {
//                     var compressed = LZString.compressToUTF16(logo);
//                     lss.add(k, compressed), cached[hash] = logo
//                 }
//                 return hash
//             }, Logo.retrieve = function(hash) {
//                 if ("undefined" == typeof cached[hash]) {
//                     var compressed = lss.get(key(hash));
//                     cached[hash] = LZString.decompressFromUTF16(compressed)
//                 }
//                 return cached[hash]
//             }, Logo.read = function(element, success, failure) {
//                 var reader = new FileReader,
//                     files = element.files,
//                     file = files[0];
//                 reader.onload = function(e) {
//                     return e = e || window.event, file.size > 786432 ? void failure("The image you have selected is too large. It must be 768KB or less") : $.inArray(file.type, ["image/jpeg", "image/gif", "image/pjpeg", "image/png"]) == -1 ? void failure("The image you uploaded is not in a file type we accept. Please use a JPEG, PNG, or GIF") : void success(e.target.result)
//                 }, reader.onerror = function(e) {
//                     switch (e = e || window.event, e.target.error.code) {
//                         case e.target.error.NOT_FOUND_ERR:
//                             failure("File not found!");
//                             break;
//                         case e.target.error.NOT_READABLE_ERR:
//                             failure("File not readable!");
//                             break;
//                         case e.target.error.ABORT_ERR:
//                             failure("Read operation was aborted!");
//                             break;
//                         case e.target.error.SECURITY_ERR:
//                             failure("File is in a locked state!");
//                             break;
//                         case e.target.error.ENCODING_ERR:
//                             failure('The file is too long to encode in a "data://" URL.');
//                             break;
//                         default:
//                             failure("Read error.")
//                     }
//                 }, reader.readAsDataURL(file)
//             }, Logo.clear = function() {
//                 cached = {}
//             };
//             var key = function(hash) {
//                 return "logo-" + hash
//             };
//             return Logo
//         }
//         angular.module("app").factory("Logo", LogoService), LogoService.$inject = ["localStorageService", "LZString", "md5"]
//     }(),
//     function() {
//         "use strict";

//         function LZStringService() {
//             return LZString
//         }
//         angular.module("app").factory("LZString", LZStringService)
//     }(),
//     function() {
//         "use strict";

//         function MD5Service() {
//             return {
//                 hash: function(str) {
//                     return md5(str)
//                 }
//             }
//         }
//         angular.module("app").factory("md5", MD5Service)
//     }(),
//     function(factory) {
//         "function" == typeof define && define.amd ? define(["jquery"], factory) : factory(jQuery)
//     }(function($) {
//         function resize() {
//             $(this).closest(".expandingText").find("div").text(this.value.replace(/\r\n/g, "\n") + " "), $(this).trigger("resize.expanding")
//         }
//         $.expandingTextarea = $.extend({
//             autoInitialize: !0,
//             initialSelector: "textarea.expanding",
//             opts: {
//                 resize: function() {}
//             }
//         }, $.expandingTextarea || {});
//         var cloneCSSProperties = ["lineHeight", "textDecoration", "letterSpacing", "fontSize", "fontFamily", "fontStyle", "fontWeight", "textTransform", "textAlign", "direction", "wordSpacing", "fontSizeAdjust", "wordWrap", "word-break", "borderLeftWidth", "borderRightWidth", "borderTopWidth", "borderBottomWidth", "paddingLeft", "paddingRight", "paddingTop", "paddingBottom", "marginLeft", "marginRight", "marginTop", "marginBottom", "boxSizing", "webkitBoxSizing", "mozBoxSizing", "msBoxSizing"],
//             textareaCSS = {
//                 position: "absolute",
//                 height: "100%",
//                 resize: "none"
//             },
//             preCSS = {
//                 visibility: "hidden",
//                 border: "0 solid",
//                 whiteSpace: "pre-wrap"
//             },
//             containerCSS = {
//                 position: "relative"
//             };
//         $.fn.expandingTextarea = function(o) {
//             var opts = $.extend({}, $.expandingTextarea.opts, o);
//             return "resize" === o ? this.trigger("input.expanding") : "destroy" === o ? (this.filter(".expanding-init").each(function() {
//                 var textarea = $(this).removeClass("expanding-init"),
//                     container = textarea.closest(".expandingText");
//                 container.before(textarea).remove(), textarea.attr("style", textarea.data("expanding-styles") || "").removeData("expanding-styles")
//             }), this) : (this.filter("textarea").not(".expanding-init").addClass("expanding-init").each(function() {
//                 var textarea = $(this);
//                 textarea.wrap("<div class='expandingText'></div>"), textarea.after("<pre class='textareaClone'><div></div></pre>");
//                 var container = textarea.parent().css(containerCSS),
//                     pre = container.find("pre").css(preCSS);
//                 textarea.data("expanding-styles", textarea.attr("style")), textarea.css(textareaCSS), $.each(cloneCSSProperties, function(i, p) {
//                     var val = textarea.css(p);
//                     pre.css(p) !== val && pre.css(p, val)
//                 }), textarea.bind("input.expanding propertychange.expanding keyup.expanding", resize), resize.apply(this), opts.resize && textarea.bind("resize.expanding", opts.resize)
//             }), this)
//         }, $(function() {
//             $.expandingTextarea.autoInitialize && $($.expandingTextarea.initialSelector).expandingTextarea()
//         })
//     }), ! function(e, n, s) {
//         function o(e, n) {
//             return typeof e === n
//         }

//         function a() {
//             var e, n, s, a, i, f, r;
//             for (var c in l)
//                 if (l.hasOwnProperty(c)) {
//                     if (e = [], n = l[c], n.name && (e.push(n.name.toLowerCase()), n.options && n.options.aliases && n.options.aliases.length))
//                         for (s = 0; s < n.options.aliases.length; s++) e.push(n.options.aliases[s].toLowerCase());
//                     for (a = o(n.fn, "function") ? n.fn() : n.fn, i = 0; i < e.length; i++) f = e[i], r = f.split("."), 1 === r.length ? Modernizr[r[0]] = a : (!Modernizr[r[0]] || Modernizr[r[0]] instanceof Boolean || (Modernizr[r[0]] = new Boolean(Modernizr[r[0]])), Modernizr[r[0]][r[1]] = a), t.push((a ? "" : "no-") + r.join("-"))
//                 }
//         }

//         function i(e) {
//             var n = r.className,
//                 s = Modernizr._config.classPrefix || "";
//             if (c && (n = n.baseVal), Modernizr._config.enableJSClass) {
//                 var o = new RegExp("(^|\\s)" + s + "no-js(\\s|$)");
//                 n = n.replace(o, "$1" + s + "js$2")
//             }
//             Modernizr._config.enableClasses && (n += " " + s + e.join(" " + s), c ? r.className.baseVal = n : r.className = n)
//         }
//         var t = [],
//             l = [],
//             f = {
//                 _version: "3.3.1",
//                 _config: {
//                     classPrefix: "",
//                     enableClasses: !0,
//                     enableJSClass: !0,
//                     usePrefixes: !0
//                 },
//                 _q: [],
//                 on: function(e, n) {
//                     var s = this;
//                     setTimeout(function() {
//                         n(s[e])
//                     }, 0)
//                 },
//                 addTest: function(e, n, s) {
//                     l.push({
//                         name: e,
//                         fn: n,
//                         options: s
//                     })
//                 },
//                 addAsyncTest: function(e) {
//                     l.push({
//                         name: null,
//                         fn: e
//                     })
//                 }
//             },
//             Modernizr = function() {};
//         Modernizr.prototype = f, Modernizr = new Modernizr, Modernizr.addTest("filereader", !!(e.File && e.FileList && e.FileReader));
//         var r = n.documentElement,
//             c = "svg" === r.nodeName.toLowerCase();
//         a(), i(t), delete f.addTest, delete f.addAsyncTest;
//         for (var u = 0; u < Modernizr._q.length; u++) Modernizr._q[u]();
//         e.Modernizr = Modernizr
//     }(window, document), angular.module("app").run(["$templateCache", function($templateCache) {
//         "use strict";
//         $templateCache.put("/templates/currency-selector.html", '<div class=modal-header>\n\t<a role=button class=close ng-click=cancel() aria-hidden=true>&times;</a>\n\t<h4 class=modal-title>\n\t\tSelect Currency\n\t</h4>\n</div>\n<div class=modal-body>\n\t<div class="modal-selector slim">\n\t\t<div class=search>\n\t\t\t<div class="searchbar light">\n\t\t\t\t<div class=bar>\n\t\t\t\t\t<div class=icon><span class=ion-search></span></div>\n\t\t\t\t\t<input class=form-control ng-model=search tabindex=2000>\n\t\t\t\t\t<div class="icon right" ng-show=search>\n\t\t\t\t\t\t<button type=button class="btn btn-link" ng-click="search=\'\'" tabindex=2001>\n\t\t\t\t\t\t\t<span class=ion-close-circled></span>\n\t\t\t\t\t\t</button>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t</div>\n\n\t\t<div class=currencies-list tabindex=0>\n\t\t\t<a class="currency noselect" ng-repeat="currency in currencies | filter:search | orderBy:\'name\' as results" ng-click=select(currency) tabindex="{{$index + 2003}}">\n\t\t\t\t<div class=title>\n\t\t\t\t\t{{currency.name}}\n\t\t\t\t</div>\n\t\t\t\t<div class=symbol>\n\t\t\t\t\t{{currency.symbol}}\n\t\t\t\t</div>\n\t\t\t\t<div class="ion arrow"></div>\n\t\t\t</a>\n\t\t\t<div class=empty ng-show="results.length==0">\n\t\t\t\tNo matching currencies found\n\t\t\t</div>\n\t\t</div>\n\t</div>\n</div>'), $templateCache.put("/templates/email.html", '<form name=emailForm ng-submit=send(invoice,email) class=email-form>\n\t<div class=modal-header>\n\t\t<a role=button class=close ng-click=cancel() aria-hidden=true>&times;</a>\n\t\t<h4 class=modal-title>\n\t\t\tSend Invoice\n\t\t</h4>\n\t</div>\n\t<div class="modal-body form-horizontal">\n\t\t<p class="alert alert-danger" ng-show=error>{{error}}</p>\n\n\t\t<div class=form-group>\n\t\t\t<label class="control-label col-sm-3">\n\t\t\t\tTo <span class=required>*</span>\n\t\t\t</label>\n\t\t\t<div class=col-sm-9>\n\t\t\t\t<div class=input-group>\n\t\t\t\t\t<span class=input-group-addon>{{email.to_name|limitTo:20}}</span>\n\t\t\t\t\t<input type=email class=form-control placeholder="Your client\'s email address" name=to ng-model=email.to required>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t\t<div class="col-sm-9 col-sm-offset-3 no-spam-label">\n\t\t\t\t<span class=ion-locked></span> We promise to never spam your client\'s email address. We hate spam just as much as you.\n\t\t\t</div>\n\t\t</div>\n\n\t\t<div class=form-group>\n\t\t\t<label class="control-label col-sm-3">\n\t\t\t\tFrom <span class=required>*</span>\n\t\t\t</label>\n\t\t\t<div class=col-sm-9>\n\t\t\t\t<div class=input-group>\n\t\t\t\t\t<span class=input-group-addon>{{email.from_name|limitTo:20}}</span>\n\t\t\t\t\t<input type=email class=form-control placeholder="Your email address" name=from ng-model=email.from required>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t\t<div class="col-sm-9 col-sm-offset-3 delivery-confirmation-label">\n\t\t\t\tYou will receive a delivery confirmation with a copy of your invoice.\n\t\t\t</div>\n\t\t</div>\n\n\t\t<div class=form-group>\n\t\t\t<label class="control-label col-sm-3">Subject</label>\n\t\t\t<div class="col-sm-9 form-control-static">\n\t\t\t\tInvoice from {{email.from_name}}<span ng-show=invoice.number>: # {{invoice.number}}</span>\n\t\t\t</div>\n\t\t</div>\n\n\t\t<div class=form-group>\n\t\t\t<label class="control-label col-sm-3">\n\t\t\t\tMessage <span class=required>*</span>\n\t\t\t</label>\n\t\t\t<div class=col-sm-9>\n\t\t\t\t<textarea class=form-control ng-model=email.message placeholder="A friendly message to your client" expanding-textarea required></textarea>\n\t\t\t</div>\n\t\t</div>\n\t\t\n\t\t<div class=form-group ng-show="invoice.balance>0">\n\t\t\t<label class="control-label col-sm-3">\n\t\t\t\tPayment\n\t\t\t</label>\n\t\t\t<div class=col-sm-9>\n\t\t\t\t<div class=payment-option>\n\t\t\t\t\t<label class=noselect>\n\t\t\t\t\t\t<input type=checkbox ng-model=email.paypal>\n\t\t\t\t\t\tAdd <strong>PayPal</strong> payment link\n\t\t\t\t\t</label>\n\t\t\t\t\t<div class=recipient ng-show=email.paypal&&email.from>\n\t\t\t\t\t\t<strong>{{email.from}}</strong> will be the PayPal recipient.\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\n\t\t\t\t<div class=payment-option>\n\t\t\t\t\t<label class=noselect>\n\t\t\t\t\t\t<input type=checkbox ng-model=email.venmo>\n\t\t\t\t\t\tAdd <strong>Venmo</strong> payment link\n\t\t\t\t\t</label>\n\t\t\t\t\t<div class=recipient ng-show=email.venmo&&email.from>\n\t\t\t\t\t\t<strong>{{email.from}}</strong> will be the Venmo recipient.\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\n\t\t\t\t<div class=payment-option ng-show="invoice.currency==\'usd\'">\n\t\t\t\t\t<label class=noselect>\n\t\t\t\t\t\t<input type=checkbox ng-model=email.square_cash>\n\t\t\t\t\t\tAdd <strong>Square Cash</strong> payment link\n\t\t\t\t\t</label>\n\t\t\t\t\t<div class=recipient ng-if=email.square_cash>\n\t\t\t\t\t\tYour <a href=https://cash.me/cashtags target=_blank>$cashtag</a>:\n\t\t\t\t\t\t<input class="form-control input-sm input-cashtag" placeholder="i.e. $Wikipedia" ng-model=email.square_cashtag required>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t</div>\n\t</div>\n\t<div class=modal-footer>\n\t\t<div class=attach-note>\n\t\t\t<span class="glyphicon glyphicon-paperclip"></span> Invoice Attached\n\t\t</div>\n\t\t<button type=button class="btn btn-link" ng-hide=isDefault() ng-click=saveDefaults()>\n\t\t\tSave email template\n\t\t</button>\n\t\t<button type=submit class="btn btn-primary Button" ng-disabled=emailForm.$invalid||sending v-busy=sending v-busy-label=Sending v-pressable>\n\t\t\tSend\n\t\t</button>\n\t</div>\n</form>'), $templateCache.put("/templates/help.html", '<div class="body help">\n\t<h1>\n\t\t<a href=#/last class="btn btn-default">\n\t\t\t<i class=ion-arrow-left-c></i>\n\t\t</a>\n\t\tHelp\n\t</h1>\n\n\t<p class=lead>\n\t\tInvoiced Lite lets you make invoices in one-click that can be sent and paid online or downloaded. The service is free with no signup necessary!\n\t</p>\n\n\t<section>\n\t\t<h3>Why use Invoiced Lite?</h3>\n\t\t<ol>\n\t\t\t<li>\n\t\t\t\t<strong>100% FREE</strong><br>\n\t\t\t\tThere are no limits. Use it as much as you like.\n\t\t\t</li>\n\t\t\t<li>\n\t\t\t\t<strong>It\'s safe!</strong><br>\n\t\t\t\tYou are in complete control over your data. Invoiced Lite does not keep a copy of invoices you create, nor do we mine your customer data (some free invoicing tools do). We also secure our site using industry-standard SSL encryption.\n\t\t\t</li>\n\t\t\t<li>\n\t\t\t\t<strong>No signup!</strong><br>\n\t\t\t\tInvoiced Lite gives you the ability to save invoices inside of your browser, eliminating the need for an account. It\'s exhausting having to sign up for every web service you want to use. Invoiced Lite lets you generate invoices straight from the landing page!.\n\t\t\t</li>\n\t\t\t<li>\n\t\t\t\t<strong>It\'s mobile!</strong><br>\n\t\t\t\tInvoice on-the-go from any device\n\t\t\t</li>\n\t\t</ol>\n\n\t\t<p>\n\t\t\tOur objective at Invoiced is to make invoicing as simple as possible. We built this invoice generator solely dedicated to this purpose. We want to give you the best possible invoicing experience, and hope it saves you from the many frustrations that come with invoicing.\n\t\t</p>\n\t</section>\n\n\t<section>\n\t\t<h3>How do I use Invoiced Lite?</h3>\n\n\t\t<h4>System Requirements</h4>\n\t\t<p>\n\t\t\tA modern web browser is required &mdash; we &#9829; <a href=https://firefox.com target=_blank>Firefox</a>.\n\t\t</p>\n\t\t<br>\n\n\t\t<h4>Generating Invoices</h4>\n\t\t<p>\n\t\t\tIt\'s easy! Fill out the template with all the details you want on your invoice. The template editor closely matches what the result will look like. Once you are ready, just click <strong>Download Invoice</strong> to download a PDF of your invoice. If you made a mistake, don\'t worry, you can go back and update the invoice by clicking <strong>Edit this invoice</strong>.\n\t\t</p>\n\t\t<p class=text-info>\n\t\t\t<span class=ion-information-circled></span>\n\t\t\tThe download and send buttons will be disabled until you fill in your information and your client\'s information into the to/from fields. If you do not see your invoice once you click download then you should check your Downloads folder.\n\t\t</p>\n\t\t<br>\n\n\t\t<h4>Sending Invoices</h4>\n\t\t<p>\n\t\t\tInvoices can be sent straight from Invoiced Lite. Fill out the invoice template with all of the desired information. When finished, click the <strong>Send Invoice</strong> button.\n\t\t</p>\n\t\t<p>\n\t\t\tA form will appear where you need to give your client\'s email address where you want to send the invoice to and your email address. You can customize the message if you want. Once you click <strong>Send</strong> the invoice will be sent to your client as a PDF attachment with your customized message. If your client replies to the invoice email it will go to you. You will also receive a confirmation email from us with a copy of your invoice.\n\t\t</p>\n\t\t<br>\n\n\t\t<h4>Payments</h4>\n\t\t<p>\n\t\t\tYou can get paid online with PayPal, Venmo, and Square Cash for invoices sent through Invoiced Lite. Simply check the payment methods you want to accept when sending invoices and we will include a payment link with your invoice.\n\t\t</p> \n\t\t<br>\n\n\t\t<h4>Saving Invoices</h4>\n\t\t<p>\n\t\t\tInvoices are auto-saved to your device. This allows you to go back and edit past invoices.\n\t\t</p>\n\t\t<p>\n\t\t\tYou can access past invoices on the <a href=/#/invoices>My Invoices</a> page. Simply click on a previously generated invoice to open it in the editor. You can also export your invoices to a CSV (comma-separated values) file by clicking the <strong>Export</strong> button.\n\t\t</p>\n\t\t<p>\n\t\t\tIndividual invoices can be deleted by hovering over the invoice and clicking the <strong>X</strong> button. Clicking <strong>Erase Everything</strong> will erase all saved invoices and any customizations to the invoice template.\n\t\t</p>\n\n\t\t<p class="alert alert-danger">\n\t\t\t<span class=ion-alert-circled></span>\n\t\t\tClearing your browser history will clear all of your invoices. If keeping the invoices permanently is important to you, please keep a backup of each PDF.\n\t\t</p>\n\t\t<br>\n\n\t\t<h4>Customizing the Invoice Template</h4>\n\t\t<p>\n\t\t\tIf you find yourself using Invoiced Lite often, you can memorize your invoice template customizations. Just click <strong>Save Template</strong> in the right sidebar after you have finished customizing your invoice template. Now every time you use Invoiced Lite your personalized invoice template will be loaded.\n\t\t</p>\n\t\t<p>\n\t\t\tThe invoice template will remember your:\n\t\t</p>\n\t\t<ul>\n\t\t\t<li>From Address</li>\n\t\t\t<li>Logo</li>\n\t\t\t<li>Currency</li>\n\t\t\t<li>Terms</li>\n\t\t\t<li>Notes</li>\n\t\t\t<li>Field Titles</li>\n\t\t</ul>\n\t</section>\n\n\t<section>\n\t\t<h3>Invoice Generator API</h3>\n\t\t<p>\n\t\t\tSave yourself the hassle of setting up an invoice template and all of the frustration associated with generating PDFs. Our service gives you a clean interface for quick, attractive invoices generated from your code.\n\t\t</p>\n\t\t<p>\n\t\t\t<a href=https://github.com/Invoiced/invoice-generator-api class="btn btn-primary" target=_blank>\n\t\t\t\t<span class=ion-social-github></span> Learn more on GitHub\n\t\t\t</a>\n\t\t</p>\n\t</section>\n\n\t<section>\n\t<h3>What was Invoiced Lite built with?</h3>\n\t\t<p>\n\t\t\tInvoiced Lite uses <a href=https://en.wikipedia.org/wiki/Web_storage target=_blank>HTML5 localStorage</a> to remember your invoices without requiring you to create an account with us. The app was built using <a href=http://angularjs.org/ target=_blank>AngularJS</a>, a superheroic Javascript framework.\n\t\t</p>\n\t</section>\n\n\t<section>\n\t\t<h3>Need more features?</h3>\n\t\t<p>\n\t\t\tInvoiced Pro makes invoicing and getting paid as simple as possible. Your invoices are stored securely online, we notify you when a client views an invoice, and you can accept online payments!\n\t\t</p>\n\t\t<p>\n\t\t\t<a href=/upgrade class="btn btn-lg btn-primary btn-outline">\n\t\t\t\tGet Better Invoicing\n\t\t\t</a>\n\t\t</p>\n\t</section>\n\n\t<section>\n\t\t<h3>What\'s new?</h3>\n\t\t<dl class=dl-horizontal>\n\t\t\t<dt>September 12, 2016</dt>\n\t\t\t<dd>Added a "Payment Terms" field.</dd>\n\t\t\t<dt>November 25, 2015</dt>\n\t\t\t<dd>New payment options! You can now get paid online with Venmo and Square Cash. Previously we only supported PayPal.</dd>\n\t\t\t<dt>October 23, 2015</dt>\n\t\t\t<dd>The invoice generator UI has been refreshed. The interface has been cleaned up, allowing you to get invoices out the door faster.</dd>\n\t\t\t<dt>August 28, 2015</dt>\n\t\t\t<dd>We now send you an alert if an invoice email we delivered bounces several hours later.</dd>\n\t\t\t<dt>July 13, 2015</dt>\n\t\t\t<dd>Invoice numbers are now automatically generated for you. Each new invoice you create will increment the invoice number by one. Custom invoice numbers are still supported also.</dd>\n\t\t\t<dt>June 27, 2015</dt>\n\t\t\t<dd>Invoices can now be exported to a CSV (comma-separated values) file by going to My Invoices and clicking the Export to CSV button.</dd>\n\t\t\t<dt>February 13, 2015</dt>\n\t\t\t<dd>The Invoice Generator API has been launched. You can <a href=https://github.com/Invoiced/invoice-generator-api target=_blank>learn more about it on GitHub</a>.</dd>\n\t\t\t<dt>February 6, 2015</dt>\n\t\t\t<dd>Sending invoices just got better. The send invoice form has been simplified. You can now customize the entire message when sending invoices to your clients. We also send out a delivery confirmation email to you once your invoice has been delivered to your client. This replaces the "Send me a Copy" option.</dd>\n\t\t\t<dt>February 5, 2015</dt>\n\t\t\t<dd>A brand new invoice template is here! Invoicing has gotten even better. The new template is more economical with white space, makes your branding stand out more, and uses less ink if you are printing invoices.</dd>\n\t\t\t<dt>November 14, 2014</dt>\n\t\t\t<dd>Fancy decimals! The invoice template has crisper decimal formatting.</dd>\n\t\t\t<dt>November 10, 2014</dt>\n\t\t\t<dd>Improved the invoice template. Smoothed out some issues on the interface and cleaned up the UI for a quicker invoicing experience.</dd>\n\t\t\t<dt>September 8, 2014</dt>\n\t\t\t<dd>The site is now secured with SSL by default. Please update your bookmarks to <a href=https://invoice-generator.com>https://invoice-generator.com</a>. If you need to access invoices created on the non-secure version of the site, you can access them here <a href=http://invoice-generator.com/notsecure>http://invoice-generator.com/notsecure</a>. Also, improved email preview and now can save email values as defaults.</dd>\n\t\t\t<dt>August 29, 2014</dt>\n\t\t\t<dd>You can now invoice in Bitcoin! Invoiced Lite has several new currencies. Also refreshed invoice template and added a terms field.</dd>\n\t\t\t<dt>May 7, 2014</dt>\n\t\t\t<dd>Invoices have a new and improved template and invoices sent via email are delivered more reliably.</dd>\n\t\t\t<dt>March 20, 2014</dt>\n\t\t\t<dd>New features: discount and shipping lines, and the tax line can now be turned off. Also, fixed various bugs  caused by the most recent update.</dd>\n\t\t\t<dt>March 10, 2014</dt>\n\t\t\t<dd>Invoiced Lite is now mobile! The site has a fresh look that works on any device, including smartphones, tablets, and desktop screens. We have also improved the invoice template with many subtle enhancements.</dd>\n\t\t\t<dt>January 18, 2014</dt>\n\t\t\t<dd>Switched invoice PDF generation library from dompdf to wkhtmltopdf for a massive speed increase and smaller file sizes.</dd>\n\t\t\t<dt>January 15, 2014</dt>\n' + "\t\t\t<dd>Labeled 'From' and 'Client' invoice fields with labels. Fixed bug causing tall logos to not be sized properly. Line item description now wraps when automatically. Also, cleaned up invoice template design.</dd>\n\t\t\t<dt>December 3, 2013</dt>\n\t\t\t<dd>Improved error messages for improper logos and sped up page load time.</dd>\n\t\t\t<dt>September 25, 2013</dt>\n\t\t\t<dd>Corrected a bug that caused some currency symbols to render improperly.</dd>\n\t\t\t<dt>July 31, 2013</dt>\n\t\t\t<dd>Fixed a bug where the resulting PDF came out as jumbled text. We deeply apologize for any inconvenience this may have caused.</dd>\n\t\t\t<dt>July 28, 2013</dt>\n\t\t\t<dd>Longer running notes now wrap to a new page. The 'To' and 'From' fields are now left aligned. Instead of the output filename always being 'Invoice.pdf', it's now 'Invoice invoice_number.pdf' if an invoice number is given. Also made subtle design improvements to the interface and resulting invoice.</dd>\n\t\t\t<dt>July 25, 2013</dt>\n\t\t\t<dd>Limited logo file size to 1MB. Please resize anything larger to make sure it does not exceed 200 pixels in width or height. Invoice logos\n\t\t\tare not required to be square.</dd>\n\t\t\t<dt>July 16, 2013</dt>\n\t\t\t<dd>Cleaned up UI and added Venezuelen Bolivars to currencies.</dd>\n\t\t\t<dt>June 19, 2013</dt>\n\t\t\t<dd>Emails are now beautiful too! Improved email template and sped up send times.</dd>\n\t\t\t<dt>May 10, 2013</dt>\n\t\t\t<dd>Fixed various bugs. Thank you for everyone who reported problems.</dd>\n\t\t\t<dt>May 7, 2013</dt>\n\t\t\t<dd>Invoiced now supports the international date format (d/m/y).</dd>\n\t\t\t<dt>May 1, 2013</dt>\n\t\t\t<dd>Fixed bug that caused 'Amount Paid' to incorrectly round up.</dd>\n\t\t\t<dt>April 30, 2013</dt>\n\t\t\t<dd>Generated invoice PDFs now support Unicode. New button to remove invoice logos.</dd>\n\t\t\t<dt>April 26, 2013</dt>\n\t\t\t<dd>Renamed 'Invoice Generator' to 'Invoiced'. Invoices are now saved to local storage for your convenience. Improved site design, updated help documentation, and included feedback form on thank you page. Let us know what you think!</dd>\n\t\t\t<dt>March 24, 2013</dt>\n\t\t\t<dd>Improved invoice template. Now it is possible to email invoices as PDF attachments from the site.</dd>\n\t\t\t<dt>January 15, 2013</dt>\n\t\t\t<dd>Invoice Generator has been completely redesigned. New fields for 'Tax', 'Amount Paid', and 'Balance' were added. We now support additional currency symbols.\n\t\t\t\tThe limit of 5 items per invoice was removed, now any number of items may be added to an invoice. The title of any invoice field can be edited for a truly customizable invoice.</dd>\n\t\t\t<dt>June 6, 2012</dt>\n\t\t\t<dd>Launch!</dd>\n\t\t</dl>\n\t</section>\n\n\t<h3>Privacy and Terms of Use</h3>\n\t<p>\n\t\tInvoiced Lite does not store any of your information on its servers. Information only gets stored to the local storage inside your web browser, which can be erased at your discretion. The functionality on Invoiced Lite is provided \"as is\" with no expressed or implied warranties. By using Invoiced Lite you agree to not hold its owner liable for any consequential or incidental damages.\n\t</p>\n\t<p>\n\t\tThe service itself including the use of the Invoiced name, logos, domain names and other distinctive brand features are protected by copyright and other laws: &copy; Invoiced. All rights reserved. You may not duplicate, copy, or reuse any portion of the code (HTML/CSS/Javascript) or use visual design elements.\n\t</p>\n</div>"),
//             $templateCache.put("/templates/invoice.html", '<form name=invoiceForm>\n\t<div class="invoice-holder clearfix">\n\t\t<div class=mobile-btns>\n\t\t\t<div class=inner>\n\t\t\t\t<div class=my-invoices-btn>\n\t\t\t\t\t<a href=/#/invoices class="btn btn-link">\n\t\t\t\t\t\tMy Invoices\n\t\t\t\t\t\t<span class=badge ng-show="numInvoices>0">{{numInvoices}}</span>\n\t\t\t\t\t</a>\n\t\t\t\t</div>\n\t\t\t\t<div class=right>\n\t\t\t\t\t<button type=button class="btn btn-link" ng-disabled=invoiceForm.$invalid ng-click=downloadPDF()>\n\t\t\t\t\t\t<span class=ion-arrow-down-c></span>\n\t\t\t\t\t\tDownload\n\t\t\t\t\t</button>\n\t\t\t\t\t<button type=button class="btn btn-primary" ng-disabled=invoiceForm.$invalid ng-click=emailModal()>\n\t\t\t\t\t\tSend\n\t\t\t\t\t</button>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t</div>\n\n\t\t<div class="invoice-controls desktop">\n\t\t\t<div class=affix-el id=invoice-controls-affix>\n\t\t\t\t<div class="btns clearfix">\n\t\t\t\t\t<div class=btn-holder>\n\t\t\t\t\t\t<button type=button class="btn btn-primary btn-lg btn-block" ng-disabled=invoiceForm.$invalid ng-click=emailModal() tabindex=1050>\n\t\t\t\t\t\t\tSend Invoice\n\t\t\t\t\t\t</button>\n\t\t\t\t\t</div>\n\t\t\t\t\t<div class=btn-holder>\n\t\t\t\t\t\t<button type=button class="btn btn-link btn-lg btn-block" ng-disabled=invoiceForm.$invalid ng-click=downloadPDF() tabindex=1051>\n\t\t\t\t\t\t\t<span class=ion-arrow-down-c></span> Download Invoice\n\t\t\t\t\t\t</button>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\n\t\t\t\t<div class="section selected-currency">\n\t\t\t\t\t<a href=# ng-click=selectCurrency();$event.preventDefault() tabindex=1052>\n\t\t\t\t\t\tCurrency:\n\t\t\t\t\t\t<strong>{{currencyName}}</strong>\n\t\t\t\t\t\t<span class="ion-edit edit-icon"></span>\n\t\t\t\t\t</a>\n\t\t\t\t</div>\n\n\t\t\t\t<div class="section save-template">\n\t\t\t\t\t<a href=# ng-click=saveDefaults();$event.preventDefault() ng-show=!isDefault() tabindex=1053>\n\t\t\t\t\t\tSave template\n\t\t\t\t\t</a>\n\t\t\t\t\t<div class=using-default ng-show=isDefault()>\n\t\t\t\t\t\tUsing Default Template\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\n\t\t\t\t<div class="section my-invoices-btn">\n\t\t\t\t\t<a href=/#/invoices tabindex=1054>\n\t\t\t\t\t\tMy Invoices\n\t\t\t\t\t\t<span class=badge ng-show="numInvoices>0">{{numInvoices}}</span>\n\t\t\t\t\t</a>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t</div>\n\n\t\t<div class=papers>\n\t\t\t<div class=invoice>\n\t\t\t\t<div class="two-col clearfix">\n\t\t\t\t\t<div class=title>\n\t\t\t\t\t\t<input class="form-control input-label" ng-model=invoice.header tabindex=10>\n\t\t\t\t\t\t<div class=subtitle>\n\t\t\t\t\t\t\t<div class=input-group>\n\t\t\t\t\t\t\t\t<span class=input-group-addon>#</span>\n\t\t\t\t\t\t\t\t<input class=form-control tabindex=11 ng-model=invoice.number>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\n\t\t\t\t\t<div class=col>\n\t\t\t\t\t\t<div class="logo noselect">\n\t\t\t\t\t\t  \t<div class=placeholder ng-hide=invoice.logo>\n\t\t\t\t\t\t  \t\t<div class=main><span class=ion-plus-round></span> Add Your Logo</div>\n\t\t\t\t\t\t  \t\t<div class="secondary hidden">optional</div>\n\t\t\t\t\t\t  \t</div>\n\t\t\t\t\t\t\t<img ng-show=invoice.logo ng-src={{invoice.logo}} alt="Invoice Logo">\n\t\t\t\t\t\t\t<input type=file accept=image/* class=file-1 onchange=angular.element(this).scope().changeLogo(this) tabindex=12>\n\t\t\t\t\t\t\t<input type=file accept=image/* class=file-2 onchange=angular.element(this).scope().changeLogo(this)>\n\t\t\t\t\t\t\t<input type=file accept=image/* class=file-3 onchange=angular.element(this).scope().changeLogo(this)>\n\t\t\t\t\t\t\t<input type=file accept=image/* class=file-4 onchange=angular.element(this).scope().changeLogo(this)>\n\t\t\t\t\t\t\t<input type=file accept=image/* class=file-5 onchange=angular.element(this).scope().changeLogo(this)>\n\t\t\t\t\t\t\t<input type=file accept=image/* class=file-6 onchange=angular.element(this).scope().changeLogo(this)>\n\t\t\t\t\t\t\t<input type=file accept=image/* class=file-7 onchange=angular.element(this).scope().changeLogo(this)>\n\t\t\t\t\t\t\t<input type=file accept=image/* class=file-8 onchange=angular.element(this).scope().changeLogo(this)>\n\t\t\t\t\t\t\t<button class=remove-logo ng-show=invoice.logo ng-click=removeLogo() tabindex=13>\n\t\t\t\t\t\t\t\t<span class=ion-close-round></span>\n\t\t\t\t\t\t\t</button>\n\t\t\t\t\t\t</div>\n\n\t\t\t\t\t\t<div class="logo-not-supported alert alert-warning">\n\t\t\t\t\t\t\t<span class="glyphicon glyphicon-exclamation-sign"></span>\n\t\t\t\t\t\t\tUploading logos is not supported by your browser. Please consider <a href=https://firefox.com target=_blank>upgrading</a>.\n\t\t\t\t\t\t</div>\n\n\t\t\t\t\t\t<div class="contact from">\n\t\t\t\t\t\t\t<div class=value>\n\t\t\t\t\t\t\t\t<textarea class=form-control placeholder="Who is this invoice from? (required)" ng-model=invoice.from tabindex=15 required expanding-textarea></textarea>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\n\t\t\t\t\t\t<div class="contact to">\n\t\t\t\t\t\t\t<div class=field>\n\t\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.to_title tabindex=16>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div class=value>\n\t\t\t\t\t\t\t\t<textarea class=form-control placeholder="Who is this invoice to? (required)" ng-model=invoice.to tabindex=17 required expanding-textarea></textarea>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\n\t\t\t\t\t<div class="col fields">\n\t\t\t\t\t\t<div class="input-group addon-input">\n\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.date_title tabindex=19>\n\t\t\t\t\t\t\t<div class=input-group-addon>\n\t\t\t\t\t\t\t\t<input class="form-control datepicker date" ng-model=invoice.date tabindex=20 date-picker>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\n\t\t\t\t\t\t<div class="input-group addon-input">\n\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.payment_terms_title tabindex=21>\n\t\t\t\t\t\t\t<div class=input-group-addon>\n\t\t\t\t\t\t\t\t<input class=form-control ng-model=invoice.payment_terms tabindex=22>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\n\t\t\t\t\t\t<div class="input-group addon-input">\n\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.due_date_title tabindex=23>\n\t\t\t\t\t\t\t<div class=input-group-addon>\n\t\t\t\t\t\t\t\t<input class="form-control datepicker due-date" ng-model=invoice.due_date tabindex=24 date-picker>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\n\t\t\t\t\t\t<div class="input-group addon-input highlight">\n\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.balance_title tabindex=25>\n\t\t\t\t\t\t\t<div class="input-group-addon value highlight" ng-bind-html=invoice.balance|currencyFormat:invoice.currency></div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\n\t\t\t\t<div class=items-holder>\n\t\t\t\t\t<div class=items-table-header>\n\t\t\t\t\t\t<div class=amount>\n\t\t\t\t\t\t\t<div class="field bordered">\n\t\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.amount_header tabindex=29>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div class=unit_cost>\n\t\t\t\t\t\t\t<div class="field bordered">\n\t\t\t\t\t\t\t\t<input class="input-label form-control" required ng-model=invoice.unit_cost_header tabindex=28>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div class=quantity>\n\t\t\t\t\t\t\t<div class="field bordered">\n\t\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.quantity_header tabindex=27>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div class=name>\n\t\t\t\t\t\t\t<div class="field bordered">\n\t\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.item_header tabindex=26>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<div class=items-table>\n\t\t\t\t\t\t<div class=item-row ng-repeat="(k, item) in invoice.items">\n\t\t\t\t\t\t\t<div class=main-row>\n\t\t\t\t\t\t\t\t<div class=delete ng-hide="invoice.items.length==1">\n\t\t\t\t\t\t\t\t\t<button type=button class=delete-row ng-click=deleteLineItem(item) tabindex={{30+8*k+5}}>\n\t\t\t\t\t\t\t\t\t\t<i class=ion-close-round></i>\n\t\t\t\t\t\t\t\t\t</button>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t<div class="amount value" ng-bind-html=item.amount|currencyFormat:invoice.currency></div>\n\t\t\t\t\t\t\t\t<div class=unit_cost>\n\t\t\t\t\t\t\t\t\t<div ng-tabindex=30+8*k+3 ng-model=item.unit_cost currency=invoice.currency ng-required=true input-amount></div>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t<div class=quantity>\n\t\t\t\t\t\t\t\t\t<input type=number step=any class=form-control autocomplete=off ng-model=item.quantity tabindex={{30+8*k+2}} placeholder=Quantity required>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t<div class=name>\n\t\t\t\t\t\t\t\t\t<textarea class=form-control ng-model=item.name tabindex={{30+8*k+1}} placeholder="Description of service or product..." expanding-textarea></textarea>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<div class=new-line>\n\t\t\t\t\t\t<button type=button class="btn btn-primary" tabindex=1000 ng-click=addLineItem()>\n\t\t\t\t\t\t\t<span class=ion-plus-round></span>\n\t\t\t\t\t\t\tLine Item\n\t\t\t\t\t\t</button>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\n\t\t\t\t<div class="two-col clearfix rates">\n\t\t\t\t\t<div class="col col-offset">\n\t\t\t\t\t\t<div class="input-group addon-input">\n\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.subtotal_title tabindex=1001>\n\t\t\t\t\t\t\t<div class="input-group-addon value deleteable" ng-bind-html=invoice.subtotal|currencyFormat:invoice.currency></div>\n\t\t\t\t\t\t</div>\n\n\t\t\t\t\t\t<div class="input-group addon-input" ng-show=!!invoice.fields.discounts>\n\t\t\t\t\t\t\t<div class=delete>\n\t\t\t\t\t\t\t\t<button type=button class="btn btn-link" ng-click=removeDiscount()>\n\t\t\t\t\t\t\t\t\t<span class=ion-close-round></span>\n\t\t\t\t\t\t\t\t</button>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.discounts_title tabindex=1002>\n\t\t\t\t\t\t\t<div class="input-group-addon input deleteable">\n\t\t\t\t\t\t\t\t<div input-amount is-rate=discountIsRate currency=invoice.currency ng-model=invoice.discounts ng-tabindex=1003 has-selector=true></div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\n\t\t\t\t\t\t<div class="input-group addon-input" ng-show=!!invoice.fields.tax>\n\t\t\t\t\t\t\t<div class=delete>\n\t\t\t\t\t\t\t\t<button type=button class="btn btn-link" ng-click=removeTax()>\n\t\t\t\t\t\t\t\t\t<span class=ion-close-round></span>\n\t\t\t\t\t\t\t\t</button>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.tax_title tabindex=1004>\n\t\t\t\t\t\t\t<div class="input-group-addon input deleteable">\n\t\t\t\t\t\t\t\t<div input-amount is-rate=taxIsRate currency=invoice.currency ng-model=invoice.tax ng-tabindex=1005 has-selector=true></div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\n\t\t\t\t\t\t<div class="input-group addon-input" ng-show=!!invoice.fields.shipping>\n\t\t\t\t\t\t\t<div class=delete>\n\t\t\t\t\t\t\t\t<button type=button class="btn btn-link" ng-click=removeShipping()>\n\t\t\t\t\t\t\t\t\t<span class=ion-close-round></span>\n\t\t\t\t\t\t\t\t</button>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.shipping_title tabindex=1006>\n\t\t\t\t\t\t\t<div class="input-group-addon input deleteable">\n\t\t\t\t\t\t\t\t<div input-amount is-rate=false currency=invoice.currency ng-model=invoice.shipping ng-tabindex=1007></div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\n\t\t\t\t\t\t<div class=add-rates>\n\t\t\t\t\t\t\t<button type=button class="btn btn-link btn-sm" ng-click=addDiscount() ng-hide=!!invoice.fields.discounts tabindex=1008>\n\t\t\t\t\t\t\t\t<span class=ion-plus-round></span>\n\t\t\t\t\t\t\t\tDiscount\n\t\t\t\t\t\t\t</button>\n\t\t\t\t\t\t\t<button type=button class="btn btn-link btn-sm" ng-click=addTax() ng-hide=!!invoice.fields.tax tabindex=1009>\n\t\t\t\t\t\t\t\t<span class=ion-plus-round></span>\n\t\t\t\t\t\t\t\tTax\n\t\t\t\t\t\t\t</button>\n\t\t\t\t\t\t\t<button type=button class="btn btn-link btn-sm" ng-click=addShipping() ng-hide=!!invoice.fields.shipping tabindex=1010>\n\t\t\t\t\t\t\t\t<span class=ion-plus-round></span>\n\t\t\t\t\t\t\t\tShipping\n\t\t\t\t\t\t\t</button>\n\t\t\t\t\t\t</div>\n\n\t\t\t\t\t\t<div class="input-group addon-input">\n\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.total_title tabindex=1011>\n\t\t\t\t\t\t\t<div class="input-group-addon value deleteable" ng-bind-html=invoice.total|currencyFormat:invoice.currency></div>\n\t\t\t\t\t\t</div>\n\n\t\t\t\t\t\t<div class="input-group addon-input">\n\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.amount_paid_title tabindex=1012>\n\t\t\t\t\t\t\t<div class="input-group-addon input deleteable">\n\t\t\t\t\t\t\t\t<div input-amount currency=invoice.currency ng-model=invoice.amount_paid ng-tabindex=1013></div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\n\t\t\t\t<div class=footer>\n\t\t\t\t\t<div class=notes-holder>\n\t\t\t\t\t\t<div class=field>\n\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.notes_title tabindex=1014>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div class=value>\n\t\t\t\t\t\t\t<textarea class="notes form-control" placeholder="Notes - any relevant information not already covered" ng-model=invoice.notes tabindex=1015 expanding-textarea></textarea>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<div class=terms-holder>\n\t\t\t\t\t\t<div class=field>\n\t\t\t\t\t\t\t<input class="input-label form-control" ng-model=invoice.terms_title tabindex=1016>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div class=value>\n\t\t\t\t\t\t\t<textarea class="terms form-control" placeholder="Terms and conditions - late fees, payment methods, delivery schedule" ng-model=invoice.terms tabindex=1017 expanding-textarea></textarea>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t</div>\n\n\t\t<div class="invoice-controls mobile">\n\t\t\t<div class="btns clearfix visible-sm">\n\t\t\t\t<div class=btn-holder>\n\t\t\t\t\t<button class="btn btn-primary btn-lg btn-block" ng-disabled=invoiceForm.$invalid ng-click=emailModal()>\n\t\t\t\t\t\tSend Invoice\n\t\t\t\t\t</button>\n\t\t\t\t</div>\n\t\t\t\t<div class=btn-holder>\n\t\t\t\t\t<button class="btn btn-link btn-lg btn-block" ng-disabled=invoiceForm.$invalid ng-click=downloadPDF()>\n\t\t\t\t\t\t<span class=ion-arrow-down-c></span> Download Invoice\n\t\t\t\t\t</button>\n\t\t\t\t</div>\n\t\t\t</div>\n\n\t\t\t<div class="section selected-currency">\n\t\t\t\t<a href=# ng-click=selectCurrency();$event.preventDefault()>\n\t\t\t\t\tCurrency:\n\t\t\t\t\t<strong>{{currencyName}}</strong>\n\t\t\t\t\t<span class="ion-edit edit-icon"></span>\n\t\t\t\t</a>\n\t\t\t</div>\n\n\t\t\t<div class="section save-template">\n\t\t\t\t<a href=# ng-click=saveDefaults();$event.preventDefault() ng-show=!isDefault()>\n\t\t\t\t\tSave template\n\t\t\t\t</a>\n\t\t\t\t<div class=using-default ng-show=isDefault()>\n\t\t\t\t\tUsing Default Template\n\t\t\t\t</div>\n\t\t\t</div>\n\n\t\t\t<div class="section my-invoices-btn visible-sm">\n\t\t\t\t<a href=/#/invoices>\n\t\t\t\t\tMy Invoices\n\t\t\t\t\t<span class=badge ng-show="numInvoices>0">{{numInvoices}}</span>\n\t\t\t\t</a>\n\t\t\t</div>\n\t\t</div>\n\t</div>\n</form>'), $templateCache.put("/templates/invoices.html", '<div class="body my-invoices-holder">\n\t<h1>\n\t\tMy Invoices\n\t</h1>\n\t<p class=lead>\n\t\tWe automatically save any invoices that you draft to your device.\n\t</p>\n\n\t<div class=row>\n\t\t<div class=col-sm-4>\n\t\t\t<div class=search>\n\t\t\t\t<div class="searchbar light">\n\t\t\t\t\t<div class=bar>\n\t\t\t\t\t\t<div class=icon><span class=ion-search></span></div>\n\t\t\t\t\t\t<input class=form-control ng-model=search tabindex=2000>\n\t\t\t\t\t\t<div class="icon right" ng-show=search>\n\t\t\t\t\t\t\t<button type=button class="btn btn-link" ng-click="search=\'\'" tabindex=2001>\n\t\t\t\t\t\t\t\t<span class=ion-close-circled></span>\n\t\t\t\t\t\t\t</button>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t</div>\n\t\t<div class=col-sm-8>\n\t\t\t<div class=btn-toolbar>\n\t\t\t\t<button class="btn btn-link" ng-click=export()>\n\t\t\t\t\t<span class=ion-arrow-down-c></span>\n\t\t\t\t\tExport\n\t\t\t\t</button>\n\t\t\t\t<a href=#/new class="btn btn-success">\n\t\t\t\t\tNew Invoice\n\t\t\t\t</a>\n\t\t\t</div>\n\t\t</div>\n\t</div>\n\n\t<div class="my-invoices clearfix">\n\t\t<div ng-repeat="invoice in invoices | filter:search | orderBy:\'!id\' as results" class="invoice-card noselect">\n\t\t\t<a href=#/{{invoice.id}} class=tile>\n\t\t\t\t<h3 ng-bind-html=invoice.balance|currencyFormat:invoice.currency></h3>\n\t\t\t\t<div class=to>{{invoice.to|firstline}}</div>\n\t\t\t\t<div class=date>{{invoice.date}}</div>\n\t\t\t\t<button class="btn btn-link btn-trash" href=# ng-click=delete(invoice,$event)>\n\t\t\t\t\t<span class=ion-trash-b></span>\n\t\t\t\t</button>\n\t\t\t\t<div class=draft ng-if=invoice.draft></div>\n\t\t\t</a>\n\t\t</div>\n\t\t<div class=empty-message ng-show="results.length==0">\n\t\t\tNo invoices found.\n\t\t</div>\n\t</div>\n\n\t<hr>\n\t<p class=warning>\n\t\t<span class=ion-alert-circled></span>\n\t\tThese invoices are stored on your device, and not online. Clearing your browser\'s cache could cause you to lose these invoices. We recommend hanging on to a copy of each invoice you generate.\n\t</p>\n\n\t<div class=erase-everything ng-show="invoices.length>0">\n\t\t<button class="btn btn-danger btn-sm" ng-click=clearAll()>\n\t\t\tErase Everything\n\t\t</button>\n\t</div>\n</div>'), $templateCache.put("/templates/thanks.html", '<div class=body>\n\t<h1>\n\t\tThank you for invoicing with us!\n\t</h1>\n\n\t<section>\n\t\t<div ng-show="type==\'download\'">\n\t\t\t<p class="alert alert-success">\n\t\t\t\tYour invoice has been generated! If the invoice did not open automatically then you can find it in your <strong>Downloads</strong> folder.\n\t\t\t</p>\n\t\t</div>\n\n\t\t<div ng-show="type==\'send\'">\n\t\t\t<p class="alert alert-success">\n\t\t\t\tYour invoice has been sent to <strong>{{emailTo}}</strong>! We also sent a confirmation to your email address.\n\t\t\t</p>\n\t\t\t<p class=text-muted>\n\t\t\t\t<strong>Client didn\'t receive it?</strong> If it has been a few hours since the invoice was sent then kindly ask your client to check his or her spam folder. We will notify you over email if the invoice could not be delivered for any reason.\n\t\t\t</p>\n\t\t</div>\n\n\t\t<p class=text-muted>\n\t\t\t<span class=ion-information-circled></span>\n\t\t\tA copy has also been saved to your device. You can return to the <strong>My Invoices</strong> page any time to make changes to your invoice.\n\t\t</p>\n\n\t\t<h4>What\'s next?</h4>\n\t\t<div class=btn-toolbar>\n\t\t\t<a href=#/{{invoiceId}} class="btn btn-link">\n\t\t\t\t<span class=ion-arrow-left-c></span>\n\t\t\t\tEdit this invoice\n\t\t\t</a>\n\t\t\t<a href=#/invoices class="btn btn-link">\n\t\t\t\tGo to My Invoices\n\t\t\t</a>\n\t\t\t<a href=#/new class="btn btn-success">\n\t\t\t\tNew Invoice\n\t\t\t</a>\n\t\t</div>\n\t</section>\n\n\t<section>\n\t\t<h3>Need more features?</h3>\n\t\t<p class=lead>\n\t\t\tInvoiced Pro makes invoicing and getting paid as simple as possible. Your invoices are stored securely online, we notify you when a client views an invoice, and you can accept online payments.\n\t\t</p>\n\t\t<p>\n\t\t\t<a href=/upgrade class="btn btn-lg btn-primary btn-outline">\n\t\t\t\tGet Better Invoicing\n\t\t\t</a>\n\t\t</p>\n\t</section>\n\n\t<section>\n\t\t<h3>Love using Invoiced Lite? <small>Tell your friends!</small></h3>\n\t\t\t<div class=thanks-social>\n\t\t\t<a href="mailto:?subject=Check%20out%20this%20free%20invoicing%20service&amp;body=Hello%2C%0A%0AI%20wanted%20to%20share%20a%20free%20invoicing%20service%20I%20use%20that%20you%20might%20find%20helpful.%0A%0AInvoiced%20Lite%20-%20https%3A%2F%2Finvoice-generator.com%0A%0ACheers!" class="btn btn-primary btn-xs email-btn">\n\t\t\t\tEmail\n\t\t\t</a>\n\t\t\t<a href=https://twitter.com/share class=twitter-share-button data-url=https://invoice-generator.com data-text="Get free invoicing with Invoiced Lite by @invoicedapp" data-dnt=true>Tweet</a>\n\t\t\t<div class=fb-like data-href=https://invoice-generator.com data-layout=standard data-action=like data-show-faces=false data-share=true></div>\n\t\t</div>\n\t</section>\n\n\t<section>\n\t\t<h3>Tell us about any problems or suggestions</h3>\n\t\t<form name=feedbackForm ng-hide=feedbackSent ng-submit="sendFeedback(email, feedback)" class=form-horizontal>\n\t\t\t<br>\n\t\t\t<p class="alert alert-danger" ng-show=feedbackError>\n\t\t\t\t{{feedbackError}}\n\t\t\t</p>\n\t\t\t<div class=form-group>\n\t\t\t\t<div class=col-md-6>\n\t\t\t\t\t<label>Your Email Address</label>\n\t\t\t\t\t<input type=email ng-model=email class=form-control placeholder="Optional email address..">\n\t\t\t\t</div>\n\t\t\t</div>\n\n\t\t\t<div class=form-group>\n\t\t\t\t<div class=col-md-8>\n\t\t\t\t\t<label>Your Feedback</label>\n\t\t\t\t\t<div class=feedback>\n\t\t\t\t\t\t<textarea class=form-control ng-model=feedback placeholder="Feedback goes here.." expanding-textarea required></textarea>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>\n\n\t\t\t<div class=form-group>\n\t\t\t\t<div class=col-md-12>\n\t\t\t\t\t<button type=submit class="btn btn-primary" ng-disabled="feedbackForm.$invalid||sending||email==feedback" v-busy=sending v-busy-label=Sending v-pressable>\n\t\t\t\t\t\tSubmit Feedback\n\t\t\t\t\t</button>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t</form>\n\t\t<div ng-show=feedbackSent>\n\t\t\t<div class="alert alert-success">Thank you for your input!</div>\n\t\t</div>\n\t</section>\n</div>')
//     }]);
// //# sourceMappingURL=app.js.map



// function FastClick(layer, options) {
//     "use strict";

//     function bind(method, context) {
//         return function() {
//             return method.apply(context, arguments)
//         }
//     }
//     var oldOnClick;
//     if (options = options || {}, this.trackingClick = !1, this.trackingClickStart = 0, this.targetElement = null, this.touchStartX = 0, this.touchStartY = 0, this.lastTouchIdentifier = 0, this.touchBoundary = options.touchBoundary || 10, this.layer = layer, this.tapDelay = options.tapDelay || 200, !FastClick.notNeeded(layer)) {
//         for (var methods = ["onMouse", "onClick", "onTouchStart", "onTouchMove", "onTouchEnd", "onTouchCancel"], context = this, i = 0, l = methods.length; i < l; i++) context[methods[i]] = bind(context[methods[i]], context);
//         deviceIsAndroid && (layer.addEventListener("mouseover", this.onMouse, !0), layer.addEventListener("mousedown", this.onMouse, !0), layer.addEventListener("mouseup", this.onMouse, !0)), layer.addEventListener("click", this.onClick, !0), layer.addEventListener("touchstart", this.onTouchStart, !1), layer.addEventListener("touchmove", this.onTouchMove, !1), layer.addEventListener("touchend", this.onTouchEnd, !1), layer.addEventListener("touchcancel", this.onTouchCancel, !1), Event.prototype.stopImmediatePropagation || (layer.removeEventListener = function(type, callback, capture) {
//             var rmv = Node.prototype.removeEventListener;
//             "click" === type ? rmv.call(layer, type, callback.hijacked || callback, capture) : rmv.call(layer, type, callback, capture)
//         }, layer.addEventListener = function(type, callback, capture) {
//             var adv = Node.prototype.addEventListener;
//             "click" === type ? adv.call(layer, type, callback.hijacked || (callback.hijacked = function(event) {
//                 event.propagationStopped || callback(event)
//             }), capture) : adv.call(layer, type, callback, capture)
//         }), "function" == typeof layer.onclick && (oldOnClick = layer.onclick, layer.addEventListener("click", function(event) {
//             oldOnClick(event)
//         }, !1), layer.onclick = null)
//     }
// }
// if ("undefined" == typeof jQuery) throw new Error("Bootstrap's JavaScript requires jQuery"); + function($) {
//     "use strict";
//     var version = $.fn.jquery.split(" ")[0].split(".");
//     if (version[0] < 2 && version[1] < 9 || 1 == version[0] && 9 == version[1] && version[2] < 1) throw new Error("Bootstrap's JavaScript requires jQuery version 1.9.1 or higher")
// }(jQuery), + function($) {
//     "use strict";

//     function transitionEnd() {
//         var el = document.createElement("bootstrap"),
//             transEndEventNames = {
//                 WebkitTransition: "webkitTransitionEnd",
//                 MozTransition: "transitionend",
//                 OTransition: "oTransitionEnd otransitionend",
//                 transition: "transitionend"
//             };
//         for (var name in transEndEventNames)
//             if (void 0 !== el.style[name]) return {
//                 end: transEndEventNames[name]
//             };
//         return !1
//     }
//     $.fn.emulateTransitionEnd = function(duration) {
//         var called = !1,
//             $el = this;
//         $(this).one("bsTransitionEnd", function() {
//             called = !0
//         });
//         var callback = function() {
//             called || $($el).trigger($.support.transition.end)
//         };
//         return setTimeout(callback, duration), this
//     }, $(function() {
//         $.support.transition = transitionEnd(), $.support.transition && ($.event.special.bsTransitionEnd = {
//             bindType: $.support.transition.end,
//             delegateType: $.support.transition.end,
//             handle: function(e) {
//                 if ($(e.target).is(this)) return e.handleObj.handler.apply(this, arguments)
//             }
//         })
//     })
// }(jQuery), + function($) {
//     "use strict";

//     function Plugin(option) {
//         return this.each(function() {
//             var $this = $(this),
//                 data = $this.data("bs.alert");
//             data || $this.data("bs.alert", data = new Alert(this)), "string" == typeof option && data[option].call($this)
//         })
//     }
//     var dismiss = '[data-dismiss="alert"]',
//         Alert = function(el) {
//             $(el).on("click", dismiss, this.close)
//         };
//     Alert.VERSION = "3.3.4", Alert.TRANSITION_DURATION = 150, Alert.prototype.close = function(e) {
//         function removeElement() {
//             $parent.detach().trigger("closed.bs.alert").remove()
//         }
//         var $this = $(this),
//             selector = $this.attr("data-target");
//         selector || (selector = $this.attr("href"), selector = selector && selector.replace(/.*(?=#[^\s]*$)/, ""));
//         var $parent = $(selector);
//         e && e.preventDefault(), $parent.length || ($parent = $this.closest(".alert")), $parent.trigger(e = $.Event("close.bs.alert")), e.isDefaultPrevented() || ($parent.removeClass("in"), $.support.transition && $parent.hasClass("fade") ? $parent.one("bsTransitionEnd", removeElement).emulateTransitionEnd(Alert.TRANSITION_DURATION) : removeElement())
//     };
//     var old = $.fn.alert;
//     $.fn.alert = Plugin, $.fn.alert.Constructor = Alert, $.fn.alert.noConflict = function() {
//         return $.fn.alert = old, this
//     }, $(document).on("click.bs.alert.data-api", dismiss, Alert.prototype.close)
// }(jQuery), + function($) {
//     "use strict";

//     function Plugin(option) {
//         return this.each(function() {
//             var $this = $(this),
//                 data = $this.data("bs.button"),
//                 options = "object" == typeof option && option;
//             data || $this.data("bs.button", data = new Button(this, options)), "toggle" == option ? data.toggle() : option && data.setState(option)
//         })
//     }
//     var Button = function(element, options) {
//         this.$element = $(element), this.options = $.extend({}, Button.DEFAULTS, options), this.isLoading = !1
//     };
//     Button.VERSION = "3.3.4", Button.DEFAULTS = {
//         loadingText: "loading..."
//     }, Button.prototype.setState = function(state) {
//         var d = "disabled",
//             $el = this.$element,
//             val = $el.is("input") ? "val" : "html",
//             data = $el.data();
//         state += "Text", null == data.resetText && $el.data("resetText", $el[val]()), setTimeout($.proxy(function() {
//             $el[val](null == data[state] ? this.options[state] : data[state]), "loadingText" == state ? (this.isLoading = !0, $el.addClass(d).attr(d, d)) : this.isLoading && (this.isLoading = !1, $el.removeClass(d).removeAttr(d))
//         }, this), 0)
//     }, Button.prototype.toggle = function() {
//         var changed = !0,
//             $parent = this.$element.closest('[data-toggle="buttons"]');
//         if ($parent.length) {
//             var $input = this.$element.find("input");
//             "radio" == $input.prop("type") && ($input.prop("checked") && this.$element.hasClass("active") ? changed = !1 : $parent.find(".active").removeClass("active")), changed && $input.prop("checked", !this.$element.hasClass("active")).trigger("change")
//         } else this.$element.attr("aria-pressed", !this.$element.hasClass("active"));
//         changed && this.$element.toggleClass("active")
//     };
//     var old = $.fn.button;
//     $.fn.button = Plugin, $.fn.button.Constructor = Button, $.fn.button.noConflict = function() {
//         return $.fn.button = old, this
//     }, $(document).on("click.bs.button.data-api", '[data-toggle^="button"]', function(e) {
//         var $btn = $(e.target);
//         $btn.hasClass("btn") || ($btn = $btn.closest(".btn")), Plugin.call($btn, "toggle"), e.preventDefault()
//     }).on("focus.bs.button.data-api blur.bs.button.data-api", '[data-toggle^="button"]', function(e) {
//         $(e.target).closest(".btn").toggleClass("focus", /^focus(in)?$/.test(e.type))
//     })
// }(jQuery), + function($) {
//     "use strict";

//     function Plugin(option) {
//         return this.each(function() {
//             var $this = $(this),
//                 data = $this.data("bs.carousel"),
//                 options = $.extend({}, Carousel.DEFAULTS, $this.data(), "object" == typeof option && option),
//                 action = "string" == typeof option ? option : options.slide;
//             data || $this.data("bs.carousel", data = new Carousel(this, options)), "number" == typeof option ? data.to(option) : action ? data[action]() : options.interval && data.pause().cycle()
//         })
//     }
//     var Carousel = function(element, options) {
//         this.$element = $(element), this.$indicators = this.$element.find(".carousel-indicators"), this.options = options, this.paused = null, this.sliding = null, this.interval = null, this.$active = null, this.$items = null, this.options.keyboard && this.$element.on("keydown.bs.carousel", $.proxy(this.keydown, this)), "hover" == this.options.pause && !("ontouchstart" in document.documentElement) && this.$element.on("mouseenter.bs.carousel", $.proxy(this.pause, this)).on("mouseleave.bs.carousel", $.proxy(this.cycle, this))
//     };
//     Carousel.VERSION = "3.3.4", Carousel.TRANSITION_DURATION = 600, Carousel.DEFAULTS = {
//         interval: 5e3,
//         pause: "hover",
//         wrap: !0,
//         keyboard: !0
//     }, Carousel.prototype.keydown = function(e) {
//         if (!/input|textarea/i.test(e.target.tagName)) {
//             switch (e.which) {
//                 case 37:
//                     this.prev();
//                     break;
//                 case 39:
//                     this.next();
//                     break;
//                 default:
//                     return
//             }
//             e.preventDefault()
//         }
//     }, Carousel.prototype.cycle = function(e) {
//         return e || (this.paused = !1), this.interval && clearInterval(this.interval), this.options.interval && !this.paused && (this.interval = setInterval($.proxy(this.next, this), this.options.interval)), this
//     }, Carousel.prototype.getItemIndex = function(item) {
//         return this.$items = item.parent().children(".item"), this.$items.index(item || this.$active)
//     }, Carousel.prototype.getItemForDirection = function(direction, active) {
//         var activeIndex = this.getItemIndex(active),
//             willWrap = "prev" == direction && 0 === activeIndex || "next" == direction && activeIndex == this.$items.length - 1;
//         if (willWrap && !this.options.wrap) return active;
//         var delta = "prev" == direction ? -1 : 1,
//             itemIndex = (activeIndex + delta) % this.$items.length;
//         return this.$items.eq(itemIndex)
//     }, Carousel.prototype.to = function(pos) {
//         var that = this,
//             activeIndex = this.getItemIndex(this.$active = this.$element.find(".item.active"));
//         if (!(pos > this.$items.length - 1 || pos < 0)) return this.sliding ? this.$element.one("slid.bs.carousel", function() {
//             that.to(pos)
//         }) : activeIndex == pos ? this.pause().cycle() : this.slide(pos > activeIndex ? "next" : "prev", this.$items.eq(pos))
//     }, Carousel.prototype.pause = function(e) {
//         return e || (this.paused = !0), this.$element.find(".next, .prev").length && $.support.transition && (this.$element.trigger($.support.transition.end), this.cycle(!0)), this.interval = clearInterval(this.interval), this
//     }, Carousel.prototype.next = function() {
//         if (!this.sliding) return this.slide("next")
//     }, Carousel.prototype.prev = function() {
//         if (!this.sliding) return this.slide("prev")
//     }, Carousel.prototype.slide = function(type, next) {
//         var $active = this.$element.find(".item.active"),
//             $next = next || this.getItemForDirection(type, $active),
//             isCycling = this.interval,
//             direction = "next" == type ? "left" : "right",
//             that = this;
//         if ($next.hasClass("active")) return this.sliding = !1;
//         var relatedTarget = $next[0],
//             slideEvent = $.Event("slide.bs.carousel", {
//                 relatedTarget: relatedTarget,
//                 direction: direction
//             });
//         if (this.$element.trigger(slideEvent), !slideEvent.isDefaultPrevented()) {
//             if (this.sliding = !0, isCycling && this.pause(), this.$indicators.length) {
//                 this.$indicators.find(".active").removeClass("active");
//                 var $nextIndicator = $(this.$indicators.children()[this.getItemIndex($next)]);
//                 $nextIndicator && $nextIndicator.addClass("active")
//             }
//             var slidEvent = $.Event("slid.bs.carousel", {
//                 relatedTarget: relatedTarget,
//                 direction: direction
//             });
//             return $.support.transition && this.$element.hasClass("slide") ? ($next.addClass(type), $next[0].offsetWidth, $active.addClass(direction), $next.addClass(direction), $active.one("bsTransitionEnd", function() {
//                 $next.removeClass([type, direction].join(" ")).addClass("active"), $active.removeClass(["active", direction].join(" ")), that.sliding = !1, setTimeout(function() {
//                     that.$element.trigger(slidEvent)
//                 }, 0)
//             }).emulateTransitionEnd(Carousel.TRANSITION_DURATION)) : ($active.removeClass("active"), $next.addClass("active"), this.sliding = !1, this.$element.trigger(slidEvent)), isCycling && this.cycle(), this
//         }
//     };
//     var old = $.fn.carousel;
//     $.fn.carousel = Plugin, $.fn.carousel.Constructor = Carousel, $.fn.carousel.noConflict = function() {
//         return $.fn.carousel = old, this
//     };
//     var clickHandler = function(e) {
//         var href, $this = $(this),
//             $target = $($this.attr("data-target") || (href = $this.attr("href")) && href.replace(/.*(?=#[^\s]+$)/, ""));
//         if ($target.hasClass("carousel")) {
//             var options = $.extend({}, $target.data(), $this.data()),
//                 slideIndex = $this.attr("data-slide-to");
//             slideIndex && (options.interval = !1), Plugin.call($target, options), slideIndex && $target.data("bs.carousel").to(slideIndex), e.preventDefault()
//         }
//     };
//     $(document).on("click.bs.carousel.data-api", "[data-slide]", clickHandler).on("click.bs.carousel.data-api", "[data-slide-to]", clickHandler), $(window).on("load", function() {
//         $('[data-ride="carousel"]').each(function() {
//             var $carousel = $(this);
//             Plugin.call($carousel, $carousel.data())
//         })
//     })
// }(jQuery), + function($) {
//     "use strict";

//     function getTargetFromTrigger($trigger) {
//         var href, target = $trigger.attr("data-target") || (href = $trigger.attr("href")) && href.replace(/.*(?=#[^\s]+$)/, "");
//         return $(target)
//     }

//     function Plugin(option) {
//         return this.each(function() {
//             var $this = $(this),
//                 data = $this.data("bs.collapse"),
//                 options = $.extend({}, Collapse.DEFAULTS, $this.data(), "object" == typeof option && option);
//             !data && options.toggle && /show|hide/.test(option) && (options.toggle = !1), data || $this.data("bs.collapse", data = new Collapse(this, options)), "string" == typeof option && data[option]()
//         })
//     }
//     var Collapse = function(element, options) {
//         this.$element = $(element), this.options = $.extend({}, Collapse.DEFAULTS, options), this.$trigger = $('[data-toggle="collapse"][href="#' + element.id + '"],[data-toggle="collapse"][data-target="#' + element.id + '"]'), this.transitioning = null, this.options.parent ? this.$parent = this.getParent() : this.addAriaAndCollapsedClass(this.$element, this.$trigger), this.options.toggle && this.toggle()
//     };
//     Collapse.VERSION = "3.3.4", Collapse.TRANSITION_DURATION = 350, Collapse.DEFAULTS = {
//         toggle: !0
//     }, Collapse.prototype.dimension = function() {
//         var hasWidth = this.$element.hasClass("width");
//         return hasWidth ? "width" : "height"
//     }, Collapse.prototype.show = function() {
//         if (!this.transitioning && !this.$element.hasClass("in")) {
//             var activesData, actives = this.$parent && this.$parent.children(".panel").children(".in, .collapsing");
//             if (!(actives && actives.length && (activesData = actives.data("bs.collapse"), activesData && activesData.transitioning))) {
//                 var startEvent = $.Event("show.bs.collapse");
//                 if (this.$element.trigger(startEvent), !startEvent.isDefaultPrevented()) {
//                     actives && actives.length && (Plugin.call(actives, "hide"), activesData || actives.data("bs.collapse", null));
//                     var dimension = this.dimension();
//                     this.$element.removeClass("collapse").addClass("collapsing")[dimension](0).attr("aria-expanded", !0), this.$trigger.removeClass("collapsed").attr("aria-expanded", !0), this.transitioning = 1;
//                     var complete = function() {
//                         this.$element.removeClass("collapsing").addClass("collapse in")[dimension](""), this.transitioning = 0, this.$element.trigger("shown.bs.collapse")
//                     };
//                     if (!$.support.transition) return complete.call(this);
//                     var scrollSize = $.camelCase(["scroll", dimension].join("-"));
//                     this.$element.one("bsTransitionEnd", $.proxy(complete, this)).emulateTransitionEnd(Collapse.TRANSITION_DURATION)[dimension](this.$element[0][scrollSize])
//                 }
//             }
//         }
//     }, Collapse.prototype.hide = function() {
//         if (!this.transitioning && this.$element.hasClass("in")) {
//             var startEvent = $.Event("hide.bs.collapse");
//             if (this.$element.trigger(startEvent), !startEvent.isDefaultPrevented()) {
//                 var dimension = this.dimension();
//                 this.$element[dimension](this.$element[dimension]())[0].offsetHeight, this.$element.addClass("collapsing").removeClass("collapse in").attr("aria-expanded", !1), this.$trigger.addClass("collapsed").attr("aria-expanded", !1), this.transitioning = 1;
//                 var complete = function() {
//                     this.transitioning = 0, this.$element.removeClass("collapsing").addClass("collapse").trigger("hidden.bs.collapse")
//                 };
//                 return $.support.transition ? void this.$element[dimension](0).one("bsTransitionEnd", $.proxy(complete, this)).emulateTransitionEnd(Collapse.TRANSITION_DURATION) : complete.call(this)
//             }
//         }
//     }, Collapse.prototype.toggle = function() {
//         this[this.$element.hasClass("in") ? "hide" : "show"]()
//     }, Collapse.prototype.getParent = function() {
//         return $(this.options.parent).find('[data-toggle="collapse"][data-parent="' + this.options.parent + '"]').each($.proxy(function(i, element) {
//             var $element = $(element);
//             this.addAriaAndCollapsedClass(getTargetFromTrigger($element), $element)
//         }, this)).end()
//     }, Collapse.prototype.addAriaAndCollapsedClass = function($element, $trigger) {
//         var isOpen = $element.hasClass("in");
//         $element.attr("aria-expanded", isOpen), $trigger.toggleClass("collapsed", !isOpen).attr("aria-expanded", isOpen)
//     };
//     var old = $.fn.collapse;
//     $.fn.collapse = Plugin, $.fn.collapse.Constructor = Collapse, $.fn.collapse.noConflict = function() {
//         return $.fn.collapse = old, this
//     }, $(document).on("click.bs.collapse.data-api", '[data-toggle="collapse"]', function(e) {
//         var $this = $(this);
//         $this.attr("data-target") || e.preventDefault();
//         var $target = getTargetFromTrigger($this),
//             data = $target.data("bs.collapse"),
//             option = data ? "toggle" : $this.data();
//         Plugin.call($target, option)
//     })
// }(jQuery), + function($) {
//     "use strict";

//     function clearMenus(e) {
//         e && 3 === e.which || ($(backdrop).remove(), $(toggle).each(function() {
//             var $this = $(this),
//                 $parent = getParent($this),
//                 relatedTarget = {
//                     relatedTarget: this
//                 };
//             $parent.hasClass("open") && ($parent.trigger(e = $.Event("hide.bs.dropdown", relatedTarget)), e.isDefaultPrevented() || ($this.attr("aria-expanded", "false"), $parent.removeClass("open").trigger("hidden.bs.dropdown", relatedTarget)))
//         }))
//     }

//     function getParent($this) {
//         var selector = $this.attr("data-target");
//         selector || (selector = $this.attr("href"), selector = selector && /#[A-Za-z]/.test(selector) && selector.replace(/.*(?=#[^\s]*$)/, ""));
//         var $parent = selector && $(selector);
//         return $parent && $parent.length ? $parent : $this.parent()
//     }

//     function Plugin(option) {
//         return this.each(function() {
//             var $this = $(this),
//                 data = $this.data("bs.dropdown");
//             data || $this.data("bs.dropdown", data = new Dropdown(this)), "string" == typeof option && data[option].call($this)
//         })
//     }
//     var backdrop = ".dropdown-backdrop",
//         toggle = '[data-toggle="dropdown"]',
//         Dropdown = function(element) {
//             $(element).on("click.bs.dropdown", this.toggle)
//         };
//     Dropdown.VERSION = "3.3.4", Dropdown.prototype.toggle = function(e) {
//         var $this = $(this);
//         if (!$this.is(".disabled, :disabled")) {
//             var $parent = getParent($this),
//                 isActive = $parent.hasClass("open");
//             if (clearMenus(), !isActive) {
//                 "ontouchstart" in document.documentElement && !$parent.closest(".navbar-nav").length && $('<div class="dropdown-backdrop"/>').insertAfter($(this)).on("click", clearMenus);
//                 var relatedTarget = {
//                     relatedTarget: this
//                 };
//                 if ($parent.trigger(e = $.Event("show.bs.dropdown", relatedTarget)), e.isDefaultPrevented()) return;
//                 $this.trigger("focus").attr("aria-expanded", "true"), $parent.toggleClass("open").trigger("shown.bs.dropdown", relatedTarget)
//             }
//             return !1
//         }
//     }, Dropdown.prototype.keydown = function(e) {
//         if (/(38|40|27|32)/.test(e.which) && !/input|textarea/i.test(e.target.tagName)) {
//             var $this = $(this);
//             if (e.preventDefault(), e.stopPropagation(), !$this.is(".disabled, :disabled")) {
//                 var $parent = getParent($this),
//                     isActive = $parent.hasClass("open");
//                 if (!isActive && 27 != e.which || isActive && 27 == e.which) return 27 == e.which && $parent.find(toggle).trigger("focus"), $this.trigger("click");
//                 var desc = " li:not(.disabled):visible a",
//                     $items = $parent.find('[role="menu"]' + desc + ', [role="listbox"]' + desc);
//                 if ($items.length) {
//                     var index = $items.index(e.target);
//                     38 == e.which && index > 0 && index--, 40 == e.which && index < $items.length - 1 && index++, ~index || (index = 0), $items.eq(index).trigger("focus")
//                 }
//             }
//         }
//     };
//     var old = $.fn.dropdown;
//     $.fn.dropdown = Plugin, $.fn.dropdown.Constructor = Dropdown, $.fn.dropdown.noConflict = function() {
//         return $.fn.dropdown = old, this
//     }, $(document).on("click.bs.dropdown.data-api", clearMenus).on("click.bs.dropdown.data-api", ".dropdown form", function(e) {
//         e.stopPropagation()
//     }).on("click.bs.dropdown.data-api", toggle, Dropdown.prototype.toggle).on("keydown.bs.dropdown.data-api", toggle, Dropdown.prototype.keydown).on("keydown.bs.dropdown.data-api", '[role="menu"]', Dropdown.prototype.keydown).on("keydown.bs.dropdown.data-api", '[role="listbox"]', Dropdown.prototype.keydown)
// }(jQuery), + function($) {
//     "use strict";

//     function Plugin(option, _relatedTarget) {
//         return this.each(function() {
//             var $this = $(this),
//                 data = $this.data("bs.modal"),
//                 options = $.extend({}, Modal.DEFAULTS, $this.data(), "object" == typeof option && option);
//             data || $this.data("bs.modal", data = new Modal(this, options)), "string" == typeof option ? data[option](_relatedTarget) : options.show && data.show(_relatedTarget)
//         })
//     }
//     var Modal = function(element, options) {
//         this.options = options, this.$body = $(document.body), this.$element = $(element), this.$dialog = this.$element.find(".modal-dialog"), this.$backdrop = null, this.isShown = null, this.originalBodyPad = null, this.scrollbarWidth = 0, this.ignoreBackdropClick = !1, this.options.remote && this.$element.find(".modal-content").load(this.options.remote, $.proxy(function() {
//             this.$element.trigger("loaded.bs.modal")
//         }, this))
//     };
//     Modal.VERSION = "3.3.4", Modal.TRANSITION_DURATION = 300, Modal.BACKDROP_TRANSITION_DURATION = 150, Modal.DEFAULTS = {
//         backdrop: !0,
//         keyboard: !0,
//         show: !0
//     }, Modal.prototype.toggle = function(_relatedTarget) {
//         return this.isShown ? this.hide() : this.show(_relatedTarget)
//     }, Modal.prototype.show = function(_relatedTarget) {
//         var that = this,
//             e = $.Event("show.bs.modal", {
//                 relatedTarget: _relatedTarget
//             });
//         this.$element.trigger(e), this.isShown || e.isDefaultPrevented() || (this.isShown = !0, this.checkScrollbar(), this.setScrollbar(), this.$body.addClass("modal-open"), this.escape(), this.resize(), this.$element.on("click.dismiss.bs.modal", '[data-dismiss="modal"]', $.proxy(this.hide, this)), this.$dialog.on("mousedown.dismiss.bs.modal", function() {
//             that.$element.one("mouseup.dismiss.bs.modal", function(e) {
//                 $(e.target).is(that.$element) && (that.ignoreBackdropClick = !0)
//             })
//         }), this.backdrop(function() {
//             var transition = $.support.transition && that.$element.hasClass("fade");
//             that.$element.parent().length || that.$element.appendTo(that.$body), that.$element.show().scrollTop(0), that.adjustDialog(), transition && that.$element[0].offsetWidth, that.$element.addClass("in").attr("aria-hidden", !1), that.enforceFocus();
//             var e = $.Event("shown.bs.modal", {
//                 relatedTarget: _relatedTarget
//             });
//             transition ? that.$dialog.one("bsTransitionEnd", function() {
//                 that.$element.trigger("focus").trigger(e)
//             }).emulateTransitionEnd(Modal.TRANSITION_DURATION) : that.$element.trigger("focus").trigger(e)
//         }))
//     }, Modal.prototype.hide = function(e) {
//         e && e.preventDefault(), e = $.Event("hide.bs.modal"), this.$element.trigger(e), this.isShown && !e.isDefaultPrevented() && (this.isShown = !1, this.escape(), this.resize(), $(document).off("focusin.bs.modal"), this.$element.removeClass("in").attr("aria-hidden", !0).off("click.dismiss.bs.modal").off("mouseup.dismiss.bs.modal"), this.$dialog.off("mousedown.dismiss.bs.modal"), $.support.transition && this.$element.hasClass("fade") ? this.$element.one("bsTransitionEnd", $.proxy(this.hideModal, this)).emulateTransitionEnd(Modal.TRANSITION_DURATION) : this.hideModal())
//     }, Modal.prototype.enforceFocus = function() {
//         $(document).off("focusin.bs.modal").on("focusin.bs.modal", $.proxy(function(e) {
//             this.$element[0] === e.target || this.$element.has(e.target).length || this.$element.trigger("focus")
//         }, this))
//     }, Modal.prototype.escape = function() {
//         this.isShown && this.options.keyboard ? this.$element.on("keydown.dismiss.bs.modal", $.proxy(function(e) {
//             27 == e.which && this.hide()
//         }, this)) : this.isShown || this.$element.off("keydown.dismiss.bs.modal")
//     }, Modal.prototype.resize = function() {
//         this.isShown ? $(window).on("resize.bs.modal", $.proxy(this.handleUpdate, this)) : $(window).off("resize.bs.modal")
//     }, Modal.prototype.hideModal = function() {
//         var that = this;
//         this.$element.hide(), this.backdrop(function() {
//             that.$body.removeClass("modal-open"), that.resetAdjustments(), that.resetScrollbar(), that.$element.trigger("hidden.bs.modal")
//         })
//     }, Modal.prototype.removeBackdrop = function() {
//         this.$backdrop && this.$backdrop.remove(), this.$backdrop = null
//     }, Modal.prototype.backdrop = function(callback) {
//         var that = this,
//             animate = this.$element.hasClass("fade") ? "fade" : "";
//         if (this.isShown && this.options.backdrop) {
//             var doAnimate = $.support.transition && animate;
//             if (this.$backdrop = $('<div class="modal-backdrop ' + animate + '" />').appendTo(this.$body), this.$element.on("click.dismiss.bs.modal", $.proxy(function(e) {
//                     return this.ignoreBackdropClick ? void(this.ignoreBackdropClick = !1) : void(e.target === e.currentTarget && ("static" == this.options.backdrop ? this.$element[0].focus() : this.hide()))
//                 }, this)), doAnimate && this.$backdrop[0].offsetWidth, this.$backdrop.addClass("in"), !callback) return;
//             doAnimate ? this.$backdrop.one("bsTransitionEnd", callback).emulateTransitionEnd(Modal.BACKDROP_TRANSITION_DURATION) : callback()
//         } else if (!this.isShown && this.$backdrop) {
//             this.$backdrop.removeClass("in");
//             var callbackRemove = function() {
//                 that.removeBackdrop(), callback && callback()
//             };
//             $.support.transition && this.$element.hasClass("fade") ? this.$backdrop.one("bsTransitionEnd", callbackRemove).emulateTransitionEnd(Modal.BACKDROP_TRANSITION_DURATION) : callbackRemove()
//         } else callback && callback()
//     }, Modal.prototype.handleUpdate = function() {
//         this.adjustDialog()
//     }, Modal.prototype.adjustDialog = function() {
//         var modalIsOverflowing = this.$element[0].scrollHeight > document.documentElement.clientHeight;
//         this.$element.css({
//             paddingLeft: !this.bodyIsOverflowing && modalIsOverflowing ? this.scrollbarWidth : "",
//             paddingRight: this.bodyIsOverflowing && !modalIsOverflowing ? this.scrollbarWidth : ""
//         })
//     }, Modal.prototype.resetAdjustments = function() {
//         this.$element.css({
//             paddingLeft: "",
//             paddingRight: ""
//         })
//     }, Modal.prototype.checkScrollbar = function() {
//         var fullWindowWidth = window.innerWidth;
//         if (!fullWindowWidth) {
//             var documentElementRect = document.documentElement.getBoundingClientRect();
//             fullWindowWidth = documentElementRect.right - Math.abs(documentElementRect.left)
//         }
//         this.bodyIsOverflowing = document.body.clientWidth < fullWindowWidth, this.scrollbarWidth = this.measureScrollbar()
//     }, Modal.prototype.setScrollbar = function() {
//         var bodyPad = parseInt(this.$body.css("padding-right") || 0, 10);
//         this.originalBodyPad = document.body.style.paddingRight || "", this.bodyIsOverflowing && this.$body.css("padding-right", bodyPad + this.scrollbarWidth)
//     }, Modal.prototype.resetScrollbar = function() {
//         this.$body.css("padding-right", this.originalBodyPad)
//     }, Modal.prototype.measureScrollbar = function() {
//         var scrollDiv = document.createElement("div");
//         scrollDiv.className = "modal-scrollbar-measure", this.$body.append(scrollDiv);
//         var scrollbarWidth = scrollDiv.offsetWidth - scrollDiv.clientWidth;
//         return this.$body[0].removeChild(scrollDiv), scrollbarWidth
//     };
//     var old = $.fn.modal;
//     $.fn.modal = Plugin, $.fn.modal.Constructor = Modal, $.fn.modal.noConflict = function() {
//         return $.fn.modal = old, this
//     }, $(document).on("click.bs.modal.data-api", '[data-toggle="modal"]', function(e) {
//         var $this = $(this),
//             href = $this.attr("href"),
//             $target = $($this.attr("data-target") || href && href.replace(/.*(?=#[^\s]+$)/, "")),
//             option = $target.data("bs.modal") ? "toggle" : $.extend({
//                 remote: !/#/.test(href) && href
//             }, $target.data(), $this.data());
//         $this.is("a") && e.preventDefault(), $target.one("show.bs.modal", function(showEvent) {
//             showEvent.isDefaultPrevented() || $target.one("hidden.bs.modal", function() {
//                 $this.is(":visible") && $this.trigger("focus")
//             })
//         }), Plugin.call($target, option, this)
//     })
// }(jQuery), + function($) {
//     "use strict";

//     function Plugin(option) {
//         return this.each(function() {
//             var $this = $(this),
//                 data = $this.data("bs.tooltip"),
//                 options = "object" == typeof option && option;
//             !data && /destroy|hide/.test(option) || (data || $this.data("bs.tooltip", data = new Tooltip(this, options)), "string" == typeof option && data[option]())
//         })
//     }
//     var Tooltip = function(element, options) {
//         this.type = null, this.options = null, this.enabled = null, this.timeout = null, this.hoverState = null, this.$element = null, this.init("tooltip", element, options)
//     };
//     Tooltip.VERSION = "3.3.4", Tooltip.TRANSITION_DURATION = 150, Tooltip.DEFAULTS = {
//         animation: !0,
//         placement: "top",
//         selector: !1,
//         template: '<div class="tooltip" role="tooltip"><div class="tooltip-arrow"></div><div class="tooltip-inner"></div></div>',
//         trigger: "hover focus",
//         title: "",
//         delay: 0,
//         html: !1,
//         container: !1,
//         viewport: {
//             selector: "body",
//             padding: 0
//         }
//     }, Tooltip.prototype.init = function(type, element, options) {
//         if (this.enabled = !0, this.type = type, this.$element = $(element), this.options = this.getOptions(options), this.$viewport = this.options.viewport && $(this.options.viewport.selector || this.options.viewport), this.$element[0] instanceof document.constructor && !this.options.selector) throw new Error("`selector` option must be specified when initializing " + this.type + " on the window.document object!");
//         for (var triggers = this.options.trigger.split(" "), i = triggers.length; i--;) {
//             var trigger = triggers[i];
//             if ("click" == trigger) this.$element.on("click." + this.type, this.options.selector, $.proxy(this.toggle, this));
//             else if ("manual" != trigger) {
//                 var eventIn = "hover" == trigger ? "mouseenter" : "focusin",
//                     eventOut = "hover" == trigger ? "mouseleave" : "focusout";
//                 this.$element.on(eventIn + "." + this.type, this.options.selector, $.proxy(this.enter, this)), this.$element.on(eventOut + "." + this.type, this.options.selector, $.proxy(this.leave, this))
//             }
//         }
//         this.options.selector ? this._options = $.extend({}, this.options, {
//             trigger: "manual",
//             selector: ""
//         }) : this.fixTitle()
//     }, Tooltip.prototype.getDefaults = function() {
//         return Tooltip.DEFAULTS
//     }, Tooltip.prototype.getOptions = function(options) {
//         return options = $.extend({}, this.getDefaults(), this.$element.data(), options), options.delay && "number" == typeof options.delay && (options.delay = {
//             show: options.delay,
//             hide: options.delay
//         }), options
//     }, Tooltip.prototype.getDelegateOptions = function() {
//         var options = {},
//             defaults = this.getDefaults();
//         return this._options && $.each(this._options, function(key, value) {
//             defaults[key] != value && (options[key] = value)
//         }), options
//     }, Tooltip.prototype.enter = function(obj) {
//         var self = obj instanceof this.constructor ? obj : $(obj.currentTarget).data("bs." + this.type);
//         return self && self.$tip && self.$tip.is(":visible") ? void(self.hoverState = "in") : (self || (self = new this.constructor(obj.currentTarget, this.getDelegateOptions()), $(obj.currentTarget).data("bs." + this.type, self)), clearTimeout(self.timeout), self.hoverState = "in", self.options.delay && self.options.delay.show ? void(self.timeout = setTimeout(function() {
//             "in" == self.hoverState && self.show()
//         }, self.options.delay.show)) : self.show())
//     }, Tooltip.prototype.leave = function(obj) {
//         var self = obj instanceof this.constructor ? obj : $(obj.currentTarget).data("bs." + this.type);
//         return self || (self = new this.constructor(obj.currentTarget, this.getDelegateOptions()), $(obj.currentTarget).data("bs." + this.type, self)), clearTimeout(self.timeout), self.hoverState = "out", self.options.delay && self.options.delay.hide ? void(self.timeout = setTimeout(function() {
//             "out" == self.hoverState && self.hide()
//         }, self.options.delay.hide)) : self.hide()
//     }, Tooltip.prototype.show = function() {
//         var e = $.Event("show.bs." + this.type);
//         if (this.hasContent() && this.enabled) {
//             this.$element.trigger(e);
//             var inDom = $.contains(this.$element[0].ownerDocument.documentElement, this.$element[0]);
//             if (e.isDefaultPrevented() || !inDom) return;
//             var that = this,
//                 $tip = this.tip(),
//                 tipId = this.getUID(this.type);
//             this.setContent(), $tip.attr("id", tipId), this.$element.attr("aria-describedby", tipId), this.options.animation && $tip.addClass("fade");
//             var placement = "function" == typeof this.options.placement ? this.options.placement.call(this, $tip[0], this.$element[0]) : this.options.placement,
//                 autoToken = /\s?auto?\s?/i,
//                 autoPlace = autoToken.test(placement);
//             autoPlace && (placement = placement.replace(autoToken, "") || "top"), $tip.detach().css({
//                 top: 0,
//                 left: 0,
//                 display: "block"
//             }).addClass(placement).data("bs." + this.type, this), this.options.container ? $tip.appendTo(this.options.container) : $tip.insertAfter(this.$element);
//             var pos = this.getPosition(),
//                 actualWidth = $tip[0].offsetWidth,
//                 actualHeight = $tip[0].offsetHeight;
//             if (autoPlace) {
//                 var orgPlacement = placement,
//                     $container = this.options.container ? $(this.options.container) : this.$element.parent(),
//                     containerDim = this.getPosition($container);
//                 placement = "bottom" == placement && pos.bottom + actualHeight > containerDim.bottom ? "top" : "top" == placement && pos.top - actualHeight < containerDim.top ? "bottom" : "right" == placement && pos.right + actualWidth > containerDim.width ? "left" : "left" == placement && pos.left - actualWidth < containerDim.left ? "right" : placement, $tip.removeClass(orgPlacement).addClass(placement)
//             }
//             var calculatedOffset = this.getCalculatedOffset(placement, pos, actualWidth, actualHeight);
//             this.applyPlacement(calculatedOffset, placement);
//             var complete = function() {
//                 var prevHoverState = that.hoverState;
//                 that.$element.trigger("shown.bs." + that.type), that.hoverState = null, "out" == prevHoverState && that.leave(that)
//             };
//             $.support.transition && this.$tip.hasClass("fade") ? $tip.one("bsTransitionEnd", complete).emulateTransitionEnd(Tooltip.TRANSITION_DURATION) : complete()
//         }
//     }, Tooltip.prototype.applyPlacement = function(offset, placement) {
//         var $tip = this.tip(),
//             width = $tip[0].offsetWidth,
//             height = $tip[0].offsetHeight,
//             marginTop = parseInt($tip.css("margin-top"), 10),
//             marginLeft = parseInt($tip.css("margin-left"), 10);
//         isNaN(marginTop) && (marginTop = 0), isNaN(marginLeft) && (marginLeft = 0), offset.top = offset.top + marginTop, offset.left = offset.left + marginLeft, $.offset.setOffset($tip[0], $.extend({
//             using: function(props) {
//                 $tip.css({
//                     top: Math.round(props.top),
//                     left: Math.round(props.left)
//                 })
//             }
//         }, offset), 0), $tip.addClass("in");
//         var actualWidth = $tip[0].offsetWidth,
//             actualHeight = $tip[0].offsetHeight;
//         "top" == placement && actualHeight != height && (offset.top = offset.top + height - actualHeight);
//         var delta = this.getViewportAdjustedDelta(placement, offset, actualWidth, actualHeight);
//         delta.left ? offset.left += delta.left : offset.top += delta.top;
//         var isVertical = /top|bottom/.test(placement),
//             arrowDelta = isVertical ? 2 * delta.left - width + actualWidth : 2 * delta.top - height + actualHeight,
//             arrowOffsetPosition = isVertical ? "offsetWidth" : "offsetHeight";
//         $tip.offset(offset), this.replaceArrow(arrowDelta, $tip[0][arrowOffsetPosition], isVertical)
//     }, Tooltip.prototype.replaceArrow = function(delta, dimension, isVertical) {
//         this.arrow().css(isVertical ? "left" : "top", 50 * (1 - delta / dimension) + "%").css(isVertical ? "top" : "left", "")
//     }, Tooltip.prototype.setContent = function() {
//         var $tip = this.tip(),
//             title = this.getTitle();
//         $tip.find(".tooltip-inner")[this.options.html ? "html" : "text"](title), $tip.removeClass("fade in top bottom left right")
//     }, Tooltip.prototype.hide = function(callback) {
//         function complete() {
//             "in" != that.hoverState && $tip.detach(), that.$element.removeAttr("aria-describedby").trigger("hidden.bs." + that.type), callback && callback()
//         }
//         var that = this,
//             $tip = $(this.$tip),
//             e = $.Event("hide.bs." + this.type);
//         if (this.$element.trigger(e), !e.isDefaultPrevented()) return $tip.removeClass("in"), $.support.transition && $tip.hasClass("fade") ? $tip.one("bsTransitionEnd", complete).emulateTransitionEnd(Tooltip.TRANSITION_DURATION) : complete(), this.hoverState = null, this
//     }, Tooltip.prototype.fixTitle = function() {
//         var $e = this.$element;
//         ($e.attr("title") || "string" != typeof $e.attr("data-original-title")) && $e.attr("data-original-title", $e.attr("title") || "").attr("title", "")
//     }, Tooltip.prototype.hasContent = function() {
//         return this.getTitle()
//     }, Tooltip.prototype.getPosition = function($element) {
//         $element = $element || this.$element;
//         var el = $element[0],
//             isBody = "BODY" == el.tagName,
//             elRect = el.getBoundingClientRect();
//         null == elRect.width && (elRect = $.extend({}, elRect, {
//             width: elRect.right - elRect.left,
//             height: elRect.bottom - elRect.top
//         }));
//         var elOffset = isBody ? {
//                 top: 0,
//                 left: 0
//             } : $element.offset(),
//             scroll = {
//                 scroll: isBody ? document.documentElement.scrollTop || document.body.scrollTop : $element.scrollTop()
//             },
//             outerDims = isBody ? {
//                 width: $(window).width(),
//                 height: $(window).height()
//             } : null;
//         return $.extend({}, elRect, scroll, outerDims, elOffset)
//     }, Tooltip.prototype.getCalculatedOffset = function(placement, pos, actualWidth, actualHeight) {
//         return "bottom" == placement ? {
//             top: pos.top + pos.height,
//             left: pos.left + pos.width / 2 - actualWidth / 2
//         } : "top" == placement ? {
//             top: pos.top - actualHeight,
//             left: pos.left + pos.width / 2 - actualWidth / 2
//         } : "left" == placement ? {
//             top: pos.top + pos.height / 2 - actualHeight / 2,
//             left: pos.left - actualWidth
//         } : {
//             top: pos.top + pos.height / 2 - actualHeight / 2,
//             left: pos.left + pos.width
//         }
//     }, Tooltip.prototype.getViewportAdjustedDelta = function(placement, pos, actualWidth, actualHeight) {
//         var delta = {
//             top: 0,
//             left: 0
//         };
//         if (!this.$viewport) return delta;
//         var viewportPadding = this.options.viewport && this.options.viewport.padding || 0,
//             viewportDimensions = this.getPosition(this.$viewport);
//         if (/right|left/.test(placement)) {
//             var topEdgeOffset = pos.top - viewportPadding - viewportDimensions.scroll,
//                 bottomEdgeOffset = pos.top + viewportPadding - viewportDimensions.scroll + actualHeight;
//             topEdgeOffset < viewportDimensions.top ? delta.top = viewportDimensions.top - topEdgeOffset : bottomEdgeOffset > viewportDimensions.top + viewportDimensions.height && (delta.top = viewportDimensions.top + viewportDimensions.height - bottomEdgeOffset)
//         } else {
//             var leftEdgeOffset = pos.left - viewportPadding,
//                 rightEdgeOffset = pos.left + viewportPadding + actualWidth;
//             leftEdgeOffset < viewportDimensions.left ? delta.left = viewportDimensions.left - leftEdgeOffset : rightEdgeOffset > viewportDimensions.width && (delta.left = viewportDimensions.left + viewportDimensions.width - rightEdgeOffset)
//         }
//         return delta
//     }, Tooltip.prototype.getTitle = function() {
//         var title, $e = this.$element,
//             o = this.options;
//         return title = $e.attr("data-original-title") || ("function" == typeof o.title ? o.title.call($e[0]) : o.title)
//     }, Tooltip.prototype.getUID = function(prefix) {
//         do prefix += ~~(1e6 * Math.random()); while (document.getElementById(prefix));
//         return prefix
//     }, Tooltip.prototype.tip = function() {
//         return this.$tip = this.$tip || $(this.options.template)
//     }, Tooltip.prototype.arrow = function() {
//         return this.$arrow = this.$arrow || this.tip().find(".tooltip-arrow")
//     }, Tooltip.prototype.enable = function() {
//         this.enabled = !0
//     }, Tooltip.prototype.disable = function() {
//         this.enabled = !1
//     }, Tooltip.prototype.toggleEnabled = function() {
//         this.enabled = !this.enabled
//     }, Tooltip.prototype.toggle = function(e) {
//         var self = this;
//         e && (self = $(e.currentTarget).data("bs." + this.type), self || (self = new this.constructor(e.currentTarget, this.getDelegateOptions()), $(e.currentTarget).data("bs." + this.type, self))), self.tip().hasClass("in") ? self.leave(self) : self.enter(self)
//     }, Tooltip.prototype.destroy = function() {
//         var that = this;
//         clearTimeout(this.timeout), this.hide(function() {
//             that.$element.off("." + that.type).removeData("bs." + that.type)
//         })
//     };
//     var old = $.fn.tooltip;
//     $.fn.tooltip = Plugin, $.fn.tooltip.Constructor = Tooltip, $.fn.tooltip.noConflict = function() {
//         return $.fn.tooltip = old, this
//     }
// }(jQuery), + function($) {
//     "use strict";

//     function Plugin(option) {
//         return this.each(function() {
//             var $this = $(this),
//                 data = $this.data("bs.popover"),
//                 options = "object" == typeof option && option;
//             !data && /destroy|hide/.test(option) || (data || $this.data("bs.popover", data = new Popover(this, options)), "string" == typeof option && data[option]())
//         })
//     }
//     var Popover = function(element, options) {
//         this.init("popover", element, options)
//     };
//     if (!$.fn.tooltip) throw new Error("Popover requires tooltip.js");
//     Popover.VERSION = "3.3.4", Popover.DEFAULTS = $.extend({}, $.fn.tooltip.Constructor.DEFAULTS, {
//         placement: "right",
//         trigger: "click",
//         content: "",
//         template: '<div class="popover" role="tooltip"><div class="arrow"></div><h3 class="popover-title"></h3><div class="popover-content"></div></div>'
//     }), Popover.prototype = $.extend({}, $.fn.tooltip.Constructor.prototype), Popover.prototype.constructor = Popover, Popover.prototype.getDefaults = function() {
//         return Popover.DEFAULTS
//     }, Popover.prototype.setContent = function() {
//         var $tip = this.tip(),
//             title = this.getTitle(),
//             content = this.getContent();
//         $tip.find(".popover-title")[this.options.html ? "html" : "text"](title), $tip.find(".popover-content").children().detach().end()[this.options.html ? "string" == typeof content ? "html" : "append" : "text"](content), $tip.removeClass("fade top bottom left right in"), $tip.find(".popover-title").html() || $tip.find(".popover-title").hide()
//     }, Popover.prototype.hasContent = function() {
//         return this.getTitle() || this.getContent()
//     }, Popover.prototype.getContent = function() {
//         var $e = this.$element,
//             o = this.options;
//         return $e.attr("data-content") || ("function" == typeof o.content ? o.content.call($e[0]) : o.content)
//     }, Popover.prototype.arrow = function() {
//         return this.$arrow = this.$arrow || this.tip().find(".arrow")
//     };
//     var old = $.fn.popover;
//     $.fn.popover = Plugin, $.fn.popover.Constructor = Popover, $.fn.popover.noConflict = function() {
//         return $.fn.popover = old, this
//     }
// }(jQuery), + function($) {
//     "use strict";

//     function ScrollSpy(element, options) {
//         this.$body = $(document.body), this.$scrollElement = $($(element).is(document.body) ? window : element), this.options = $.extend({}, ScrollSpy.DEFAULTS, options), this.selector = (this.options.target || "") + " .nav li > a", this.offsets = [], this.targets = [], this.activeTarget = null, this.scrollHeight = 0, this.$scrollElement.on("scroll.bs.scrollspy", $.proxy(this.process, this)), this.refresh(), this.process()
//     }

//     function Plugin(option) {
//         return this.each(function() {
//             var $this = $(this),
//                 data = $this.data("bs.scrollspy"),
//                 options = "object" == typeof option && option;
//             data || $this.data("bs.scrollspy", data = new ScrollSpy(this, options)), "string" == typeof option && data[option]()
//         })
//     }
//     ScrollSpy.VERSION = "3.3.4", ScrollSpy.DEFAULTS = {
//         offset: 10
//     }, ScrollSpy.prototype.getScrollHeight = function() {
//         return this.$scrollElement[0].scrollHeight || Math.max(this.$body[0].scrollHeight, document.documentElement.scrollHeight)
//     }, ScrollSpy.prototype.refresh = function() {
//         var that = this,
//             offsetMethod = "offset",
//             offsetBase = 0;
//         this.offsets = [], this.targets = [], this.scrollHeight = this.getScrollHeight(), $.isWindow(this.$scrollElement[0]) || (offsetMethod = "position", offsetBase = this.$scrollElement.scrollTop()), this.$body.find(this.selector).map(function() {
//             var $el = $(this),
//                 href = $el.data("target") || $el.attr("href"),
//                 $href = /^#./.test(href) && $(href);
//             return $href && $href.length && $href.is(":visible") && [
//                 [$href[offsetMethod]().top + offsetBase, href]
//             ] || null
//         }).sort(function(a, b) {
//             return a[0] - b[0]
//         }).each(function() {
//             that.offsets.push(this[0]), that.targets.push(this[1])
//         })
//     }, ScrollSpy.prototype.process = function() {
//         var i, scrollTop = this.$scrollElement.scrollTop() + this.options.offset,
//             scrollHeight = this.getScrollHeight(),
//             maxScroll = this.options.offset + scrollHeight - this.$scrollElement.height(),
//             offsets = this.offsets,
//             targets = this.targets,
//             activeTarget = this.activeTarget;
//         if (this.scrollHeight != scrollHeight && this.refresh(), scrollTop >= maxScroll) return activeTarget != (i = targets[targets.length - 1]) && this.activate(i);
//         if (activeTarget && scrollTop < offsets[0]) return this.activeTarget = null, this.clear();
//         for (i = offsets.length; i--;) activeTarget != targets[i] && scrollTop >= offsets[i] && (void 0 === offsets[i + 1] || scrollTop < offsets[i + 1]) && this.activate(targets[i])
//     }, ScrollSpy.prototype.activate = function(target) {
//         this.activeTarget = target, this.clear();
//         var selector = this.selector + '[data-target="' + target + '"],' + this.selector + '[href="' + target + '"]',
//             active = $(selector).parents("li").addClass("active");
//         active.parent(".dropdown-menu").length && (active = active.closest("li.dropdown").addClass("active")), active.trigger("activate.bs.scrollspy")
//     }, ScrollSpy.prototype.clear = function() {
//         $(this.selector).parentsUntil(this.options.target, ".active").removeClass("active")
//     };
//     var old = $.fn.scrollspy;
//     $.fn.scrollspy = Plugin, $.fn.scrollspy.Constructor = ScrollSpy, $.fn.scrollspy.noConflict = function() {
//         return $.fn.scrollspy = old, this
//     }, $(window).on("load.bs.scrollspy.data-api", function() {
//         $('[data-spy="scroll"]').each(function() {
//             var $spy = $(this);
//             Plugin.call($spy, $spy.data())
//         })
//     })
// }(jQuery), + function($) {
//     "use strict";

//     function Plugin(option) {
//         return this.each(function() {
//             var $this = $(this),
//                 data = $this.data("bs.tab");
//             data || $this.data("bs.tab", data = new Tab(this)), "string" == typeof option && data[option]()
//         })
//     }
//     var Tab = function(element) {
//         this.element = $(element)
//     };
//     Tab.VERSION = "3.3.4", Tab.TRANSITION_DURATION = 150, Tab.prototype.show = function() {
//         var $this = this.element,
//             $ul = $this.closest("ul:not(.dropdown-menu)"),
//             selector = $this.data("target");
//         if (selector || (selector = $this.attr("href"), selector = selector && selector.replace(/.*(?=#[^\s]*$)/, "")), !$this.parent("li").hasClass("active")) {
//             var $previous = $ul.find(".active:last a"),
//                 hideEvent = $.Event("hide.bs.tab", {
//                     relatedTarget: $this[0]
//                 }),
//                 showEvent = $.Event("show.bs.tab", {
//                     relatedTarget: $previous[0]
//                 });
//             if ($previous.trigger(hideEvent), $this.trigger(showEvent), !showEvent.isDefaultPrevented() && !hideEvent.isDefaultPrevented()) {
//                 var $target = $(selector);
//                 this.activate($this.closest("li"), $ul), this.activate($target, $target.parent(), function() {
//                     $previous.trigger({
//                         type: "hidden.bs.tab",
//                         relatedTarget: $this[0]
//                     }), $this.trigger({
//                         type: "shown.bs.tab",
//                         relatedTarget: $previous[0]
//                     })
//                 })
//             }
//         }
//     }, Tab.prototype.activate = function(element, container, callback) {
//         function next() {
//             $active.removeClass("active").find("> .dropdown-menu > .active").removeClass("active").end().find('[data-toggle="tab"]').attr("aria-expanded", !1), element.addClass("active").find('[data-toggle="tab"]').attr("aria-expanded", !0), transition ? (element[0].offsetWidth, element.addClass("in")) : element.removeClass("fade"), element.parent(".dropdown-menu").length && element.closest("li.dropdown").addClass("active").end().find('[data-toggle="tab"]').attr("aria-expanded", !0), callback && callback()
//         }
//         var $active = container.find("> .active"),
//             transition = callback && $.support.transition && ($active.length && $active.hasClass("fade") || !!container.find("> .fade").length);
//         $active.length && transition ? $active.one("bsTransitionEnd", next).emulateTransitionEnd(Tab.TRANSITION_DURATION) : next(), $active.removeClass("in")
//     };
//     var old = $.fn.tab;
//     $.fn.tab = Plugin, $.fn.tab.Constructor = Tab, $.fn.tab.noConflict = function() {
//         return $.fn.tab = old, this
//     };
//     var clickHandler = function(e) {
//         e.preventDefault(), Plugin.call($(this), "show")
//     };
//     $(document).on("click.bs.tab.data-api", '[data-toggle="tab"]', clickHandler).on("click.bs.tab.data-api", '[data-toggle="pill"]', clickHandler)
// }(jQuery), + function($) {
//     "use strict";

//     function Plugin(option) {
//         return this.each(function() {
//             var $this = $(this),
//                 data = $this.data("bs.affix"),
//                 options = "object" == typeof option && option;
//             data || $this.data("bs.affix", data = new Affix(this, options)), "string" == typeof option && data[option]()
//         })
//     }
//     var Affix = function(element, options) {
//         this.options = $.extend({}, Affix.DEFAULTS, options), this.$target = $(this.options.target).on("scroll.bs.affix.data-api", $.proxy(this.checkPosition, this)).on("click.bs.affix.data-api", $.proxy(this.checkPositionWithEventLoop, this)), this.$element = $(element), this.affixed = null, this.unpin = null, this.pinnedOffset = null, this.checkPosition()
//     };
//     Affix.VERSION = "3.3.4", Affix.RESET = "affix affix-top affix-bottom", Affix.DEFAULTS = {
//         offset: 0,
//         target: window
//     }, Affix.prototype.getState = function(scrollHeight, height, offsetTop, offsetBottom) {
//         var scrollTop = this.$target.scrollTop(),
//             position = this.$element.offset(),
//             targetHeight = this.$target.height();
//         if (null != offsetTop && "top" == this.affixed) return scrollTop < offsetTop && "top";
//         if ("bottom" == this.affixed) return null != offsetTop ? !(scrollTop + this.unpin <= position.top) && "bottom" : !(scrollTop + targetHeight <= scrollHeight - offsetBottom) && "bottom";
//         var initializing = null == this.affixed,
//             colliderTop = initializing ? scrollTop : position.top,
//             colliderHeight = initializing ? targetHeight : height;
//         return null != offsetTop && scrollTop <= offsetTop ? "top" : null != offsetBottom && colliderTop + colliderHeight >= scrollHeight - offsetBottom && "bottom"
//     }, Affix.prototype.getPinnedOffset = function() {
//         if (this.pinnedOffset) return this.pinnedOffset;
//         this.$element.removeClass(Affix.RESET).addClass("affix");
//         var scrollTop = this.$target.scrollTop(),
//             position = this.$element.offset();
//         return this.pinnedOffset = position.top - scrollTop
//     }, Affix.prototype.checkPositionWithEventLoop = function() {
//         setTimeout($.proxy(this.checkPosition, this), 1)
//     }, Affix.prototype.checkPosition = function() {
//         if (this.$element.is(":visible")) {
//             var height = this.$element.height(),
//                 offset = this.options.offset,
//                 offsetTop = offset.top,
//                 offsetBottom = offset.bottom,
//                 scrollHeight = $(document.body).height();
//             "object" != typeof offset && (offsetBottom = offsetTop = offset), "function" == typeof offsetTop && (offsetTop = offset.top(this.$element)), "function" == typeof offsetBottom && (offsetBottom = offset.bottom(this.$element));
//             var affix = this.getState(scrollHeight, height, offsetTop, offsetBottom);
//             if (this.affixed != affix) {
//                 null != this.unpin && this.$element.css("top", "");
//                 var affixType = "affix" + (affix ? "-" + affix : ""),
//                     e = $.Event(affixType + ".bs.affix");
//                 if (this.$element.trigger(e), e.isDefaultPrevented()) return;
//                 this.affixed = affix, this.unpin = "bottom" == affix ? this.getPinnedOffset() : null, this.$element.removeClass(Affix.RESET).addClass(affixType).trigger(affixType.replace("affix", "affixed") + ".bs.affix")
//             }
//             "bottom" == affix && this.$element.offset({
//                 top: scrollHeight - height - offsetBottom
//             })
//         }
//     };
//     var old = $.fn.affix;
//     $.fn.affix = Plugin, $.fn.affix.Constructor = Affix, $.fn.affix.noConflict = function() {
//         return $.fn.affix = old, this
//     }, $(window).on("load", function() {
//         $('[data-spy="affix"]').each(function() {
//             var $spy = $(this),
//                 data = $spy.data();
//             data.offset = data.offset || {}, null != data.offsetBottom && (data.offset.bottom = data.offsetBottom), null != data.offsetTop && (data.offset.top = data.offsetTop), Plugin.call($spy, data)
//         })
//     })
// }(jQuery), angular.module("ui.bootstrap", ["ui.bootstrap.tpls", "ui.bootstrap.transition", "ui.bootstrap.collapse", "ui.bootstrap.accordion", "ui.bootstrap.alert", "ui.bootstrap.bindHtml", "ui.bootstrap.buttons", "ui.bootstrap.carousel", "ui.bootstrap.dateparser", "ui.bootstrap.position", "ui.bootstrap.datepicker", "ui.bootstrap.dropdown", "ui.bootstrap.modal", "ui.bootstrap.pagination", "ui.bootstrap.tooltip", "ui.bootstrap.popover", "ui.bootstrap.progressbar", "ui.bootstrap.rating", "ui.bootstrap.tabs", "ui.bootstrap.timepicker", "ui.bootstrap.typeahead"]), angular.module("ui.bootstrap.tpls", ["template/accordion/accordion-group.html", "template/accordion/accordion.html", "template/alert/alert.html", "template/carousel/carousel.html", "template/carousel/slide.html", "template/datepicker/datepicker.html", "template/datepicker/day.html", "template/datepicker/month.html", "template/datepicker/popup.html", "template/datepicker/year.html", "template/modal/backdrop.html", "template/modal/window.html", "template/pagination/pager.html", "template/pagination/pagination.html", "template/tooltip/tooltip-html-unsafe-popup.html", "template/tooltip/tooltip-popup.html", "template/popover/popover.html", "template/progressbar/bar.html", "template/progressbar/progress.html", "template/progressbar/progressbar.html", "template/rating/rating.html", "template/tabs/tab.html", "template/tabs/tabset.html", "template/timepicker/timepicker.html", "template/typeahead/typeahead-match.html", "template/typeahead/typeahead-popup.html"]), angular.module("ui.bootstrap.transition", []).factory("$transition", ["$q", "$timeout", "$rootScope", function($q, $timeout, $rootScope) {
//         function findEndEventName(endEventNames) {
//             for (var name in endEventNames)
//                 if (void 0 !== transElement.style[name]) return endEventNames[name]
//         }
//         var $transition = function(element, trigger, options) {
//                 options = options || {};
//                 var deferred = $q.defer(),
//                     endEventName = $transition[options.animation ? "animationEndEventName" : "transitionEndEventName"],
//                     transitionEndHandler = function(event) {
//                         $rootScope.$apply(function() {
//                             element.unbind(endEventName, transitionEndHandler), deferred.resolve(element)
//                         })
//                     };
//                 return endEventName && element.bind(endEventName, transitionEndHandler), $timeout(function() {
//                     angular.isString(trigger) ? element.addClass(trigger) : angular.isFunction(trigger) ? trigger(element) : angular.isObject(trigger) && element.css(trigger), endEventName || deferred.resolve(element)
//                 }), deferred.promise.cancel = function() {
//                     endEventName && element.unbind(endEventName, transitionEndHandler), deferred.reject("Transition cancelled")
//                 }, deferred.promise
//             },
//             transElement = document.createElement("trans"),
//             transitionEndEventNames = {
//                 WebkitTransition: "webkitTransitionEnd",
//                 MozTransition: "transitionend",
//                 OTransition: "oTransitionEnd",
//                 transition: "transitionend"
//             },
//             animationEndEventNames = {
//                 WebkitTransition: "webkitAnimationEnd",
//                 MozTransition: "animationend",
//                 OTransition: "oAnimationEnd",
//                 transition: "animationend"
//             };
//         return $transition.transitionEndEventName = findEndEventName(transitionEndEventNames), $transition.animationEndEventName = findEndEventName(animationEndEventNames), $transition
//     }]), angular.module("ui.bootstrap.collapse", ["ui.bootstrap.transition"]).directive("collapse", ["$transition", function($transition) {
//         return {
//             link: function(scope, element, attrs) {
//                 function doTransition(change) {
//                     function newTransitionDone() {
//                         currentTransition === newTransition && (currentTransition = void 0)
//                     }
//                     var newTransition = $transition(element, change);
//                     return currentTransition && currentTransition.cancel(), currentTransition = newTransition, newTransition.then(newTransitionDone, newTransitionDone), newTransition
//                 }

//                 function expand() {
//                     initialAnimSkip ? (initialAnimSkip = !1, expandDone()) : (element.removeClass("collapse").addClass("collapsing"), doTransition({
//                         height: element[0].scrollHeight + "px"
//                     }).then(expandDone))
//                 }

//                 function expandDone() {
//                     element.removeClass("collapsing"), element.addClass("collapse in"), element.css({
//                         height: "auto"
//                     })
//                 }

//                 function collapse() {
//                     if (initialAnimSkip) initialAnimSkip = !1, collapseDone(), element.css({
//                         height: 0
//                     });
//                     else {
//                         element.css({
//                             height: element[0].scrollHeight + "px"
//                         });
//                         element[0].offsetWidth;
//                         element.removeClass("collapse in").addClass("collapsing"), doTransition({
//                             height: 0
//                         }).then(collapseDone)
//                     }
//                 }

//                 function collapseDone() {
//                     element.removeClass("collapsing"), element.addClass("collapse")
//                 }
//                 var currentTransition, initialAnimSkip = !0;
//                 scope.$watch(attrs.collapse, function(shouldCollapse) {
//                     shouldCollapse ? collapse() : expand()
//                 })
//             }
//         }
//     }]), angular.module("ui.bootstrap.accordion", ["ui.bootstrap.collapse"]).constant("accordionConfig", {
//         closeOthers: !0
//     }).controller("AccordionController", ["$scope", "$attrs", "accordionConfig", function($scope, $attrs, accordionConfig) {
//         this.groups = [], this.closeOthers = function(openGroup) {
//             var closeOthers = angular.isDefined($attrs.closeOthers) ? $scope.$eval($attrs.closeOthers) : accordionConfig.closeOthers;
//             closeOthers && angular.forEach(this.groups, function(group) {
//                 group !== openGroup && (group.isOpen = !1)
//             })
//         }, this.addGroup = function(groupScope) {
//             var that = this;
//             this.groups.push(groupScope), groupScope.$on("$destroy", function(event) {
//                 that.removeGroup(groupScope)
//             })
//         }, this.removeGroup = function(group) {
//             var index = this.groups.indexOf(group);
//             index !== -1 && this.groups.splice(index, 1)
//         }
//     }]).directive("accordion", function() {
//         return {
//             restrict: "EA",
//             controller: "AccordionController",
//             transclude: !0,
//             replace: !1,
//             templateUrl: "template/accordion/accordion.html"
//         }
//     }).directive("accordionGroup", function() {
//         return {
//             require: "^accordion",
//             restrict: "EA",
//             transclude: !0,
//             replace: !0,
//             templateUrl: "template/accordion/accordion-group.html",
//             scope: {
//                 heading: "@",
//                 isOpen: "=?",
//                 isDisabled: "=?"
//             },
//             controller: function() {
//                 this.setHeading = function(element) {
//                     this.heading = element
//                 }
//             },
//             link: function(scope, element, attrs, accordionCtrl) {
//                 accordionCtrl.addGroup(scope), scope.$watch("isOpen", function(value) {
//                     value && accordionCtrl.closeOthers(scope)
//                 }), scope.toggleOpen = function() {
//                     scope.isDisabled || (scope.isOpen = !scope.isOpen)
//                 }
//             }
//         }
//     }).directive("accordionHeading", function() {
//         return {
//             restrict: "EA",
//             transclude: !0,
//             template: "",
//             replace: !0,
//             require: "^accordionGroup",
//             link: function(scope, element, attr, accordionGroupCtrl, transclude) {
//                 accordionGroupCtrl.setHeading(transclude(scope, function() {}))
//             }
//         }
//     }).directive("accordionTransclude", function() {
//         return {
//             require: "^accordionGroup",
//             link: function(scope, element, attr, controller) {
//                 scope.$watch(function() {
//                     return controller[attr.accordionTransclude]
//                 }, function(heading) {
//                     heading && (element.html(""), element.append(heading))
//                 })
//             }
//         }
//     }), angular.module("ui.bootstrap.alert", []).controller("AlertController", ["$scope", "$attrs", function($scope, $attrs) {
//         $scope.closeable = "close" in $attrs
//     }]).directive("alert", function() {
//         return {
//             restrict: "EA",
//             controller: "AlertController",
//             templateUrl: "template/alert/alert.html",
//             transclude: !0,
//             replace: !0,
//             scope: {
//                 type: "@",
//                 close: "&"
//             }
//         }
//     }), angular.module("ui.bootstrap.bindHtml", []).directive("bindHtmlUnsafe", function() {
//         return function(scope, element, attr) {
//             element.addClass("ng-binding").data("$binding", attr.bindHtmlUnsafe), scope.$watch(attr.bindHtmlUnsafe, function(value) {
//                 element.html(value || "")
//             })
//         }
//     }), angular.module("ui.bootstrap.buttons", []).constant("buttonConfig", {
//         activeClass: "active",
//         toggleEvent: "click"
//     }).controller("ButtonsController", ["buttonConfig", function(buttonConfig) {
//         this.activeClass = buttonConfig.activeClass || "active", this.toggleEvent = buttonConfig.toggleEvent || "click"
//     }]).directive("btnRadio", function() {
//         return {
//             require: ["btnRadio", "ngModel"],
//             controller: "ButtonsController",
//             link: function(scope, element, attrs, ctrls) {
//                 var buttonsCtrl = ctrls[0],
//                     ngModelCtrl = ctrls[1];
//                 ngModelCtrl.$render = function() {
//                     element.toggleClass(buttonsCtrl.activeClass, angular.equals(ngModelCtrl.$modelValue, scope.$eval(attrs.btnRadio)))
//                 }, element.bind(buttonsCtrl.toggleEvent, function() {
//                     var isActive = element.hasClass(buttonsCtrl.activeClass);
//                     isActive && !angular.isDefined(attrs.uncheckable) || scope.$apply(function() {
//                         ngModelCtrl.$setViewValue(isActive ? null : scope.$eval(attrs.btnRadio)), ngModelCtrl.$render()
//                     })
//                 })
//             }
//         }
//     }).directive("btnCheckbox", function() {
//         return {
//             require: ["btnCheckbox", "ngModel"],
//             controller: "ButtonsController",
//             link: function(scope, element, attrs, ctrls) {
//                 function getTrueValue() {
//                     return getCheckboxValue(attrs.btnCheckboxTrue, !0)
//                 }

//                 function getFalseValue() {
//                     return getCheckboxValue(attrs.btnCheckboxFalse, !1)
//                 }

//                 function getCheckboxValue(attributeValue, defaultValue) {
//                     var val = scope.$eval(attributeValue);
//                     return angular.isDefined(val) ? val : defaultValue
//                 }
//                 var buttonsCtrl = ctrls[0],
//                     ngModelCtrl = ctrls[1];
//                 ngModelCtrl.$render = function() {
//                     element.toggleClass(buttonsCtrl.activeClass, angular.equals(ngModelCtrl.$modelValue, getTrueValue()))
//                 }, element.bind(buttonsCtrl.toggleEvent, function() {
//                     scope.$apply(function() {
//                         ngModelCtrl.$setViewValue(element.hasClass(buttonsCtrl.activeClass) ? getFalseValue() : getTrueValue()), ngModelCtrl.$render()
//                     })
//                 })
//             }
//         }
//     }), angular.module("ui.bootstrap.carousel", ["ui.bootstrap.transition"]).controller("CarouselController", ["$scope", "$timeout", "$transition", function($scope, $timeout, $transition) {
//         function restartTimer() {
//             resetTimer();
//             var interval = +$scope.interval;
//             !isNaN(interval) && interval >= 0 && (currentTimeout = $timeout(timerFn, interval))
//         }

//         function resetTimer() {
//             currentTimeout && ($timeout.cancel(currentTimeout), currentTimeout = null)
//         }

//         function timerFn() {
//             isPlaying ? ($scope.next(), restartTimer()) : $scope.pause()
//         }
//         var currentTimeout, isPlaying, self = this,
//             slides = self.slides = $scope.slides = [],
//             currentIndex = -1;
//         self.currentSlide = null;
//         var destroyed = !1;
//         self.select = $scope.select = function(nextSlide, direction) {
//             function goNext() {
//                 if (!destroyed) {
//                     if (self.currentSlide && angular.isString(direction) && !$scope.noTransition && nextSlide.$element) {
//                         nextSlide.$element.addClass(direction);
//                         nextSlide.$element[0].offsetWidth;
//                         angular.forEach(slides, function(slide) {
//                                 angular.extend(slide, {
//                                     direction: "",
//                                     entering: !1,
//                                     leaving: !1,
//                                     active: !1
//                                 })
//                             }), angular.extend(nextSlide, {
//                                 direction: direction,
//                                 active: !0,
//                                 entering: !0
//                             }), angular.extend(self.currentSlide || {}, {
//                                 direction: direction,
//                                 leaving: !0
//                             }), $scope.$currentTransition = $transition(nextSlide.$element, {}),
//                             function(next, current) {
//                                 $scope.$currentTransition.then(function() {
//                                     transitionDone(next, current)
//                                 }, function() {
//                                     transitionDone(next, current)
//                                 })
//                             }(nextSlide, self.currentSlide)
//                     } else transitionDone(nextSlide, self.currentSlide);
//                     self.currentSlide = nextSlide, currentIndex = nextIndex, restartTimer()
//                 }
//             }

//             function transitionDone(next, current) {
//                 angular.extend(next, {
//                     direction: "",
//                     active: !0,
//                     leaving: !1,
//                     entering: !1
//                 }), angular.extend(current || {}, {
//                     direction: "",
//                     active: !1,
//                     leaving: !1,
//                     entering: !1
//                 }), $scope.$currentTransition = null
//             }
//             var nextIndex = slides.indexOf(nextSlide);
//             void 0 === direction && (direction = nextIndex > currentIndex ? "next" : "prev"), nextSlide && nextSlide !== self.currentSlide && ($scope.$currentTransition ? ($scope.$currentTransition.cancel(), $timeout(goNext)) : goNext())
//         }, $scope.$on("$destroy", function() {
//             destroyed = !0
//         }), self.indexOfSlide = function(slide) {
//             return slides.indexOf(slide)
//         }, $scope.next = function() {
//             var newIndex = (currentIndex + 1) % slides.length;
//             if (!$scope.$currentTransition) return self.select(slides[newIndex], "next")
//         }, $scope.prev = function() {
//             var newIndex = currentIndex - 1 < 0 ? slides.length - 1 : currentIndex - 1;
//             if (!$scope.$currentTransition) return self.select(slides[newIndex], "prev")
//         }, $scope.isActive = function(slide) {
//             return self.currentSlide === slide
//         }, $scope.$watch("interval", restartTimer), $scope.$on("$destroy", resetTimer), $scope.play = function() {
//             isPlaying || (isPlaying = !0, restartTimer())
//         }, $scope.pause = function() {
//             $scope.noPause || (isPlaying = !1, resetTimer())
//         }, self.addSlide = function(slide, element) {
//             slide.$element = element, slides.push(slide), 1 === slides.length || slide.active ? (self.select(slides[slides.length - 1]), 1 == slides.length && $scope.play()) : slide.active = !1
//         }, self.removeSlide = function(slide) {
//             var index = slides.indexOf(slide);
//             slides.splice(index, 1), slides.length > 0 && slide.active ? index >= slides.length ? self.select(slides[index - 1]) : self.select(slides[index]) : currentIndex > index && currentIndex--
//         }
//     }]).directive("carousel", [function() {
//         return {
//             restrict: "EA",
//             transclude: !0,
//             replace: !0,
//             controller: "CarouselController",
//             require: "carousel",
//             templateUrl: "template/carousel/carousel.html",
//             scope: {
//                 interval: "=",
//                 noTransition: "=",
//                 noPause: "="
//             }
//         }
//     }]).directive("slide", function() {
//         return {
//             require: "^carousel",
//             restrict: "EA",
//             transclude: !0,
//             replace: !0,
//             templateUrl: "template/carousel/slide.html",
//             scope: {
//                 active: "=?"
//             },
//             link: function(scope, element, attrs, carouselCtrl) {
//                 carouselCtrl.addSlide(scope, element), scope.$on("$destroy", function() {
//                     carouselCtrl.removeSlide(scope)
//                 }), scope.$watch("active", function(active) {
//                     active && carouselCtrl.select(scope)
//                 })
//             }
//         }
//     }), angular.module("ui.bootstrap.dateparser", []).service("dateParser", ["$locale", "orderByFilter", function($locale, orderByFilter) {
//         function createParser(format) {
//             var map = [],
//                 regex = format.split("");
//             return angular.forEach(formatCodeToRegex, function(data, code) {
//                 var index = format.indexOf(code);
//                 if (index > -1) {
//                     format = format.split(""), regex[index] = "(" + data.regex + ")", format[index] = "$";
//                     for (var i = index + 1, n = index + code.length; i < n; i++) regex[i] = "", format[i] = "$";
//                     format = format.join(""), map.push({
//                         index: index,
//                         apply: data.apply
//                     })
//                 }
//             }), {
//                 regex: new RegExp("^" + regex.join("") + "$"),
//                 map: orderByFilter(map, "index")
//             }
//         }

//         function isValid(year, month, date) {
//             return 1 === month && date > 28 ? 29 === date && (year % 4 === 0 && year % 100 !== 0 || year % 400 === 0) : 3 !== month && 5 !== month && 8 !== month && 10 !== month || date < 31
//         }
//         this.parsers = {};
//         var formatCodeToRegex = {
//             yyyy: {
//                 regex: "\\d{4}",
//                 apply: function(value) {
//                     this.year = +value
//                 }
//             },
//             yy: {
//                 regex: "\\d{2}",
//                 apply: function(value) {
//                     this.year = +value + 2e3
//                 }
//             },
//             y: {
//                 regex: "\\d{1,4}",
//                 apply: function(value) {
//                     this.year = +value
//                 }
//             },
//             MMMM: {
//                 regex: $locale.DATETIME_FORMATS.MONTH.join("|"),
//                 apply: function(value) {
//                     this.month = $locale.DATETIME_FORMATS.MONTH.indexOf(value)
//                 }
//             },
//             MMM: {
//                 regex: $locale.DATETIME_FORMATS.SHORTMONTH.join("|"),
//                 apply: function(value) {
//                     this.month = $locale.DATETIME_FORMATS.SHORTMONTH.indexOf(value)
//                 }
//             },
//             MM: {
//                 regex: "0[1-9]|1[0-2]",
//                 apply: function(value) {
//                     this.month = value - 1
//                 }
//             },
//             M: {
//                 regex: "[1-9]|1[0-2]",
//                 apply: function(value) {
//                     this.month = value - 1
//                 }
//             },
//             dd: {
//                 regex: "[0-2][0-9]{1}|3[0-1]{1}",
//                 apply: function(value) {
//                     this.date = +value
//                 }
//             },
//             d: {
//                 regex: "[1-2]?[0-9]{1}|3[0-1]{1}",
//                 apply: function(value) {
//                     this.date = +value
//                 }
//             },
//             EEEE: {
//                 regex: $locale.DATETIME_FORMATS.DAY.join("|")
//             },
//             EEE: {
//                 regex: $locale.DATETIME_FORMATS.SHORTDAY.join("|")
//             }
//         };
//         this.parse = function(input, format) {
//             if (!angular.isString(input) || !format) return input;
//             format = $locale.DATETIME_FORMATS[format] || format, this.parsers[format] || (this.parsers[format] = createParser(format));
//             var parser = this.parsers[format],
//                 regex = parser.regex,
//                 map = parser.map,
//                 results = input.match(regex);
//             if (results && results.length) {
//                 for (var dt, fields = {
//                         year: 1900,
//                         month: 0,
//                         date: 1,
//                         hours: 0
//                     }, i = 1, n = results.length; i < n; i++) {
//                     var mapper = map[i - 1];
//                     mapper.apply && mapper.apply.call(fields, results[i])
//                 }
//                 return isValid(fields.year, fields.month, fields.date) && (dt = new Date(fields.year, fields.month, fields.date, fields.hours)), dt
//             }
//         }
//     }]), angular.module("ui.bootstrap.position", []).factory("$position", ["$document", "$window", function($document, $window) {
//         function getStyle(el, cssprop) {
//             return el.currentStyle ? el.currentStyle[cssprop] : $window.getComputedStyle ? $window.getComputedStyle(el)[cssprop] : el.style[cssprop]
//         }

//         function isStaticPositioned(element) {
//             return "static" === (getStyle(element, "position") || "static")
//         }
//         var parentOffsetEl = function(element) {
//             for (var docDomEl = $document[0], offsetParent = element.offsetParent || docDomEl; offsetParent && offsetParent !== docDomEl && isStaticPositioned(offsetParent);) offsetParent = offsetParent.offsetParent;
//             return offsetParent || docDomEl
//         };
//         return {
//             position: function(element) {
//                 var elBCR = this.offset(element),
//                     offsetParentBCR = {
//                         top: 0,
//                         left: 0
//                     },
//                     offsetParentEl = parentOffsetEl(element[0]);
//                 offsetParentEl != $document[0] && (offsetParentBCR = this.offset(angular.element(offsetParentEl)), offsetParentBCR.top += offsetParentEl.clientTop - offsetParentEl.scrollTop, offsetParentBCR.left += offsetParentEl.clientLeft - offsetParentEl.scrollLeft);
//                 var boundingClientRect = element[0].getBoundingClientRect();
//                 return {
//                     width: boundingClientRect.width || element.prop("offsetWidth"),
//                     height: boundingClientRect.height || element.prop("offsetHeight"),
//                     top: elBCR.top - offsetParentBCR.top,
//                     left: elBCR.left - offsetParentBCR.left
//                 }
//             },
//             offset: function(element) {
//                 var boundingClientRect = element[0].getBoundingClientRect();
//                 return {
//                     width: boundingClientRect.width || element.prop("offsetWidth"),
//                     height: boundingClientRect.height || element.prop("offsetHeight"),
//                     top: boundingClientRect.top + ($window.pageYOffset || $document[0].documentElement.scrollTop),
//                     left: boundingClientRect.left + ($window.pageXOffset || $document[0].documentElement.scrollLeft)
//                 }
//             },
//             positionElements: function(hostEl, targetEl, positionStr, appendToBody) {
//                 var hostElPos, targetElWidth, targetElHeight, targetElPos, positionStrParts = positionStr.split("-"),
//                     pos0 = positionStrParts[0],
//                     pos1 = positionStrParts[1] || "center";
//                 hostElPos = appendToBody ? this.offset(hostEl) : this.position(hostEl), targetElWidth = targetEl.prop("offsetWidth"), targetElHeight = targetEl.prop("offsetHeight");
//                 var shiftWidth = {
//                         center: function() {
//                             return hostElPos.left + hostElPos.width / 2 - targetElWidth / 2
//                         },
//                         left: function() {
//                             return hostElPos.left
//                         },
//                         right: function() {
//                             return hostElPos.left + hostElPos.width
//                         }
//                     },
//                     shiftHeight = {
//                         center: function() {
//                             return hostElPos.top + hostElPos.height / 2 - targetElHeight / 2
//                         },
//                         top: function() {
//                             return hostElPos.top
//                         },
//                         bottom: function() {
//                             return hostElPos.top + hostElPos.height
//                         }
//                     };
//                 switch (pos0) {
//                     case "right":
//                         targetElPos = {
//                             top: shiftHeight[pos1](),
//                             left: shiftWidth[pos0]()
//                         };
//                         break;
//                     case "left":
//                         targetElPos = {
//                             top: shiftHeight[pos1](),
//                             left: hostElPos.left - targetElWidth
//                         };
//                         break;
//                     case "bottom":
//                         targetElPos = {
//                             top: shiftHeight[pos0](),
//                             left: shiftWidth[pos1]()
//                         };
//                         break;
//                     default:
//                         targetElPos = {
//                             top: hostElPos.top - targetElHeight,
//                             left: shiftWidth[pos1]()
//                         }
//                 }
//                 return targetElPos
//             }
//         }
//     }]), angular.module("ui.bootstrap.datepicker", ["ui.bootstrap.dateparser", "ui.bootstrap.position"]).constant("datepickerConfig", {
//         formatDay: "dd",
//         formatMonth: "MMMM",
//         formatYear: "yyyy",
//         formatDayHeader: "EEE",
//         formatDayTitle: "MMMM yyyy",
//         formatMonthTitle: "yyyy",
//         datepickerMode: "day",
//         minMode: "day",
//         maxMode: "year",
//         showWeeks: !0,
//         startingDay: 0,
//         yearRange: 20,
//         minDate: null,
//         maxDate: null
//     }).controller("DatepickerController", ["$scope", "$attrs", "$parse", "$interpolate", "$timeout", "$log", "dateFilter", "datepickerConfig", function($scope, $attrs, $parse, $interpolate, $timeout, $log, dateFilter, datepickerConfig) {
//         var self = this,
//             ngModelCtrl = {
//                 $setViewValue: angular.noop
//             };
//         this.modes = ["day", "month", "year"], angular.forEach(["formatDay", "formatMonth", "formatYear", "formatDayHeader", "formatDayTitle", "formatMonthTitle", "minMode", "maxMode", "showWeeks", "startingDay", "yearRange"], function(key, index) {
//             self[key] = angular.isDefined($attrs[key]) ? index < 8 ? $interpolate($attrs[key])($scope.$parent) : $scope.$parent.$eval($attrs[key]) : datepickerConfig[key]
//         }), angular.forEach(["minDate", "maxDate"], function(key) {
//             $attrs[key] ? $scope.$parent.$watch($parse($attrs[key]), function(value) {
//                 self[key] = value ? new Date(value) : null, self.refreshView()
//             }) : self[key] = datepickerConfig[key] ? new Date(datepickerConfig[key]) : null
//         }), $scope.datepickerMode = $scope.datepickerMode || datepickerConfig.datepickerMode, $scope.uniqueId = "datepicker-" + $scope.$id + "-" + Math.floor(1e4 * Math.random()), this.activeDate = angular.isDefined($attrs.initDate) ? $scope.$parent.$eval($attrs.initDate) : new Date, $scope.isActive = function(dateObject) {
//             return 0 === self.compare(dateObject.date, self.activeDate) && ($scope.activeDateId = dateObject.uid, !0)
//         }, this.init = function(ngModelCtrl_) {
//             ngModelCtrl = ngModelCtrl_, ngModelCtrl.$render = function() {
//                 self.render()
//             }
//         }, this.render = function() {
//             if (ngModelCtrl.$modelValue) {
//                 var date = new Date(ngModelCtrl.$modelValue),
//                     isValid = !isNaN(date);
//                 isValid ? this.activeDate = date : $log.error('Datepicker directive: "ng-model" value must be a Date object, a number of milliseconds since 01.01.1970 or a string representing an RFC2822 or ISO 8601 date.'), ngModelCtrl.$setValidity("date", isValid)
//             }
//             this.refreshView()
//         }, this.refreshView = function() {
//             if (this.element) {
//                 this._refreshView();
//                 var date = ngModelCtrl.$modelValue ? new Date(ngModelCtrl.$modelValue) : null;
//                 ngModelCtrl.$setValidity("date-disabled", !date || this.element && !this.isDisabled(date))
//             }
//         }, this.createDateObject = function(date, format) {
//             var model = ngModelCtrl.$modelValue ? new Date(ngModelCtrl.$modelValue) : null;
//             return {
//                 date: date,
//                 label: dateFilter(date, format),
//                 selected: model && 0 === this.compare(date, model),
//                 disabled: this.isDisabled(date),
//                 current: 0 === this.compare(date, new Date)
//             }
//         }, this.isDisabled = function(date) {
//             return this.minDate && this.compare(date, this.minDate) < 0 || this.maxDate && this.compare(date, this.maxDate) > 0 || $attrs.dateDisabled && $scope.dateDisabled({
//                 date: date,
//                 mode: $scope.datepickerMode
//             })
//         }, this.split = function(arr, size) {
//             for (var arrays = []; arr.length > 0;) arrays.push(arr.splice(0, size));
//             return arrays
//         }, $scope.select = function(date) {
//             if ($scope.datepickerMode === self.minMode) {
//                 var dt = ngModelCtrl.$modelValue ? new Date(ngModelCtrl.$modelValue) : new Date(0, 0, 0, 0, 0, 0, 0);
//                 dt.setFullYear(date.getFullYear(), date.getMonth(), date.getDate()), ngModelCtrl.$setViewValue(dt), ngModelCtrl.$render()
//             } else self.activeDate = date, $scope.datepickerMode = self.modes[self.modes.indexOf($scope.datepickerMode) - 1]
//         }, $scope.move = function(direction) {
//             var year = self.activeDate.getFullYear() + direction * (self.step.years || 0),
//                 month = self.activeDate.getMonth() + direction * (self.step.months || 0);
//             self.activeDate.setFullYear(year, month, 1), self.refreshView()
//         }, $scope.toggleMode = function(direction) {
//             direction = direction || 1, $scope.datepickerMode === self.maxMode && 1 === direction || $scope.datepickerMode === self.minMode && direction === -1 || ($scope.datepickerMode = self.modes[self.modes.indexOf($scope.datepickerMode) + direction])
//         }, $scope.keys = {
//             13: "enter",
//             32: "space",
//             33: "pageup",
//             34: "pagedown",
//             35: "end",
//             36: "home",
//             37: "left",
//             38: "up",
//             39: "right",
//             40: "down"
//         };
//         var focusElement = function() {
//             $timeout(function() {
//                 self.element[0].focus()
//             }, 0, !1)
//         };
//         $scope.$on("datepicker.focus", focusElement), $scope.keydown = function(evt) {
//             var key = $scope.keys[evt.which];
//             if (key && !evt.shiftKey && !evt.altKey)
//                 if (evt.preventDefault(), evt.stopPropagation(), "enter" === key || "space" === key) {
//                     if (self.isDisabled(self.activeDate)) return;
//                     $scope.select(self.activeDate), focusElement()
//                 } else !evt.ctrlKey || "up" !== key && "down" !== key ? (self.handleKeyDown(key, evt), self.refreshView()) : ($scope.toggleMode("up" === key ? 1 : -1), focusElement())
//         }
//     }]).directive("datepicker", function() {
//         return {
//             restrict: "EA",
//             replace: !0,
//             templateUrl: "template/datepicker/datepicker.html",
//             scope: {
//                 datepickerMode: "=?",
//                 dateDisabled: "&"
//             },
//             require: ["datepicker", "?^ngModel"],
//             controller: "DatepickerController",
//             link: function(scope, element, attrs, ctrls) {
//                 var datepickerCtrl = ctrls[0],
//                     ngModelCtrl = ctrls[1];
//                 ngModelCtrl && datepickerCtrl.init(ngModelCtrl)
//             }
//         }
//     }).directive("daypicker", ["dateFilter", function(dateFilter) {
//         return {
//             restrict: "EA",
//             replace: !0,
//             templateUrl: "template/datepicker/day.html",
//             require: "^datepicker",
//             link: function(scope, element, attrs, ctrl) {
//                 function getDaysInMonth(year, month) {
//                     return 1 !== month || year % 4 !== 0 || year % 100 === 0 && year % 400 !== 0 ? DAYS_IN_MONTH[month] : 29
//                 }

//                 function getDates(startDate, n) {
//                     var dates = new Array(n),
//                         current = new Date(startDate),
//                         i = 0;
//                     for (current.setHours(12); i < n;) dates[i++] = new Date(current), current.setDate(current.getDate() + 1);
//                     return dates
//                 }

//                 function getISO8601WeekNumber(date) {
//                     var checkDate = new Date(date);
//                     checkDate.setDate(checkDate.getDate() + 4 - (checkDate.getDay() || 7));
//                     var time = checkDate.getTime();
//                     return checkDate.setMonth(0), checkDate.setDate(1), Math.floor(Math.round((time - checkDate) / 864e5) / 7) + 1
//                 }
//                 scope.showWeeks = ctrl.showWeeks, ctrl.step = {
//                     months: 1
//                 }, ctrl.element = element;
//                 var DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
//                 ctrl._refreshView = function() {
//                     var year = ctrl.activeDate.getFullYear(),
//                         month = ctrl.activeDate.getMonth(),
//                         firstDayOfMonth = new Date(year, month, 1),
//                         difference = ctrl.startingDay - firstDayOfMonth.getDay(),
//                         numDisplayedFromPreviousMonth = difference > 0 ? 7 - difference : -difference,
//                         firstDate = new Date(firstDayOfMonth);
//                     numDisplayedFromPreviousMonth > 0 && firstDate.setDate(-numDisplayedFromPreviousMonth + 1);
//                     for (var days = getDates(firstDate, 42), i = 0; i < 42; i++) days[i] = angular.extend(ctrl.createDateObject(days[i], ctrl.formatDay), {
//                         secondary: days[i].getMonth() !== month,
//                         uid: scope.uniqueId + "-" + i
//                     });
//                     scope.labels = new Array(7);
//                     for (var j = 0; j < 7; j++) scope.labels[j] = {
//                         abbr: dateFilter(days[j].date, ctrl.formatDayHeader),
//                         full: dateFilter(days[j].date, "EEEE")
//                     };
//                     if (scope.title = dateFilter(ctrl.activeDate, ctrl.formatDayTitle), scope.rows = ctrl.split(days, 7), scope.showWeeks) {
//                         scope.weekNumbers = [];
//                         for (var weekNumber = getISO8601WeekNumber(scope.rows[0][0].date), numWeeks = scope.rows.length; scope.weekNumbers.push(weekNumber++) < numWeeks;);
//                     }
//                 }, ctrl.compare = function(date1, date2) {
//                     return new Date(date1.getFullYear(), date1.getMonth(), date1.getDate()) - new Date(date2.getFullYear(), date2.getMonth(), date2.getDate())
//                 }, ctrl.handleKeyDown = function(key, evt) {
//                     var date = ctrl.activeDate.getDate();
//                     if ("left" === key) date -= 1;
//                     else if ("up" === key) date -= 7;
//                     else if ("right" === key) date += 1;
//                     else if ("down" === key) date += 7;
//                     else if ("pageup" === key || "pagedown" === key) {
//                         var month = ctrl.activeDate.getMonth() + ("pageup" === key ? -1 : 1);
//                         ctrl.activeDate.setMonth(month, 1), date = Math.min(getDaysInMonth(ctrl.activeDate.getFullYear(), ctrl.activeDate.getMonth()), date)
//                     } else "home" === key ? date = 1 : "end" === key && (date = getDaysInMonth(ctrl.activeDate.getFullYear(), ctrl.activeDate.getMonth()));
//                     ctrl.activeDate.setDate(date)
//                 }, ctrl.refreshView()
//             }
//         }
//     }]).directive("monthpicker", ["dateFilter", function(dateFilter) {
//         return {
//             restrict: "EA",
//             replace: !0,
//             templateUrl: "template/datepicker/month.html",
//             require: "^datepicker",
//             link: function(scope, element, attrs, ctrl) {
//                 ctrl.step = {
//                     years: 1
//                 }, ctrl.element = element, ctrl._refreshView = function() {
//                     for (var months = new Array(12), year = ctrl.activeDate.getFullYear(), i = 0; i < 12; i++) months[i] = angular.extend(ctrl.createDateObject(new Date(year, i, 1), ctrl.formatMonth), {
//                         uid: scope.uniqueId + "-" + i
//                     });
//                     scope.title = dateFilter(ctrl.activeDate, ctrl.formatMonthTitle), scope.rows = ctrl.split(months, 3)
//                 }, ctrl.compare = function(date1, date2) {
//                     return new Date(date1.getFullYear(), date1.getMonth()) - new Date(date2.getFullYear(), date2.getMonth())
//                 }, ctrl.handleKeyDown = function(key, evt) {
//                     var date = ctrl.activeDate.getMonth();
//                     if ("left" === key) date -= 1;
//                     else if ("up" === key) date -= 3;
//                     else if ("right" === key) date += 1;
//                     else if ("down" === key) date += 3;
//                     else if ("pageup" === key || "pagedown" === key) {
//                         var year = ctrl.activeDate.getFullYear() + ("pageup" === key ? -1 : 1);
//                         ctrl.activeDate.setFullYear(year)
//                     } else "home" === key ? date = 0 : "end" === key && (date = 11);
//                     ctrl.activeDate.setMonth(date)
//                 }, ctrl.refreshView()
//             }
//         }
//     }]).directive("yearpicker", ["dateFilter", function(dateFilter) {
//         return {
//             restrict: "EA",
//             replace: !0,
//             templateUrl: "template/datepicker/year.html",
//             require: "^datepicker",
//             link: function(scope, element, attrs, ctrl) {
//                 function getStartingYear(year) {
//                     return parseInt((year - 1) / range, 10) * range + 1
//                 }
//                 var range = ctrl.yearRange;
//                 ctrl.step = {
//                     years: range
//                 }, ctrl.element = element, ctrl._refreshView = function() {
//                     for (var years = new Array(range), i = 0, start = getStartingYear(ctrl.activeDate.getFullYear()); i < range; i++) years[i] = angular.extend(ctrl.createDateObject(new Date(start + i, 0, 1), ctrl.formatYear), {
//                         uid: scope.uniqueId + "-" + i
//                     });
//                     scope.title = [years[0].label, years[range - 1].label].join(" - "), scope.rows = ctrl.split(years, 5)
//                 }, ctrl.compare = function(date1, date2) {
//                     return date1.getFullYear() - date2.getFullYear()
//                 }, ctrl.handleKeyDown = function(key, evt) {
//                     var date = ctrl.activeDate.getFullYear();
//                     "left" === key ? date -= 1 : "up" === key ? date -= 5 : "right" === key ? date += 1 : "down" === key ? date += 5 : "pageup" === key || "pagedown" === key ? date += ("pageup" === key ? -1 : 1) * ctrl.step.years : "home" === key ? date = getStartingYear(ctrl.activeDate.getFullYear()) : "end" === key && (date = getStartingYear(ctrl.activeDate.getFullYear()) + range - 1), ctrl.activeDate.setFullYear(date)
//                 }, ctrl.refreshView()
//             }
//         }
//     }]).constant("datepickerPopupConfig", {
//         datepickerPopup: "yyyy-MM-dd",
//         currentText: "Today",
//         clearText: "Clear",
//         closeText: "Done",
//         closeOnDateSelection: !0,
//         appendToBody: !1,
//         showButtonBar: !0
//     }).directive("datepickerPopup", ["$compile", "$parse", "$document", "$position", "dateFilter", "dateParser", "datepickerPopupConfig", function($compile, $parse, $document, $position, dateFilter, dateParser, datepickerPopupConfig) {
//         return {
//             restrict: "EA",
//             require: "ngModel",
//             scope: {
//                 isOpen: "=?",
//                 currentText: "@",
//                 clearText: "@",
//                 closeText: "@",
//                 dateDisabled: "&"
//             },
//             link: function(scope, element, attrs, ngModel) {
//                 function cameltoDash(string) {
//                     return string.replace(/([A-Z])/g, function($1) {
//                         return "-" + $1.toLowerCase()
//                     })
//                 }

//                 function parseDate(viewValue) {
//                     if (viewValue) {
//                         if (angular.isDate(viewValue) && !isNaN(viewValue)) return ngModel.$setValidity("date", !0), viewValue;
//                         if (angular.isString(viewValue)) {
//                             var date = dateParser.parse(viewValue, dateFormat) || new Date(viewValue);
//                             return isNaN(date) ? void ngModel.$setValidity("date", !1) : (ngModel.$setValidity("date", !0), date)
//                         }
//                         return void ngModel.$setValidity("date", !1)
//                     }
//                     return ngModel.$setValidity("date", !0), null
//                 }
//                 var dateFormat, closeOnDateSelection = angular.isDefined(attrs.closeOnDateSelection) ? scope.$parent.$eval(attrs.closeOnDateSelection) : datepickerPopupConfig.closeOnDateSelection,
//                     appendToBody = angular.isDefined(attrs.datepickerAppendToBody) ? scope.$parent.$eval(attrs.datepickerAppendToBody) : datepickerPopupConfig.appendToBody;
//                 scope.showButtonBar = angular.isDefined(attrs.showButtonBar) ? scope.$parent.$eval(attrs.showButtonBar) : datepickerPopupConfig.showButtonBar, scope.getText = function(key) {
//                     return scope[key + "Text"] || datepickerPopupConfig[key + "Text"]
//                 }, attrs.$observe("datepickerPopup", function(value) {
//                     dateFormat = value || datepickerPopupConfig.datepickerPopup, ngModel.$render()
//                 });
//                 var popupEl = angular.element("<div datepicker-popup-wrap><div datepicker></div></div>");
//                 popupEl.attr({
//                     "ng-model": "date",
//                     "ng-change": "dateSelection()"
//                 });
//                 var datepickerEl = angular.element(popupEl.children()[0]);
//                 attrs.datepickerOptions && angular.forEach(scope.$parent.$eval(attrs.datepickerOptions), function(value, option) {
//                     datepickerEl.attr(cameltoDash(option), value)
//                 }), scope.watchData = {}, angular.forEach(["minDate", "maxDate", "datepickerMode"], function(key) {
//                     if (attrs[key]) {
//                         var getAttribute = $parse(attrs[key]);
//                         if (scope.$parent.$watch(getAttribute, function(value) {
//                                 scope.watchData[key] = value
//                             }), datepickerEl.attr(cameltoDash(key), "watchData." + key), "datepickerMode" === key) {
//                             var setAttribute = getAttribute.assign;
//                             scope.$watch("watchData." + key, function(value, oldvalue) {
//                                 value !== oldvalue && setAttribute(scope.$parent, value)
//                             })
//                         }
//                     }
//                 }), attrs.dateDisabled && datepickerEl.attr("date-disabled", "dateDisabled({ date: date, mode: mode })"), ngModel.$parsers.unshift(parseDate), scope.dateSelection = function(dt) {
//                     angular.isDefined(dt) && (scope.date = dt), ngModel.$setViewValue(scope.date), ngModel.$render(), closeOnDateSelection && (scope.isOpen = !1, element[0].focus())
//                 }, element.bind("input change keyup", function() {
//                     scope.$apply(function() {
//                         scope.date = ngModel.$modelValue
//                     })
//                 }), ngModel.$render = function() {
//                     var date = ngModel.$viewValue ? dateFilter(ngModel.$viewValue, dateFormat) : "";
//                     element.val(date), scope.date = parseDate(ngModel.$modelValue)
//                 };
//                 var documentClickBind = function(event) {
//                         scope.isOpen && event.target !== element[0] && scope.$apply(function() {
//                             scope.isOpen = !1
//                         })
//                     },
//                     keydown = function(evt, noApply) {
//                         scope.keydown(evt)
//                     };
//                 element.bind("keydown", keydown), scope.keydown = function(evt) {
//                     27 === evt.which ? (evt.preventDefault(), evt.stopPropagation(), scope.close()) : 40 !== evt.which || scope.isOpen || (scope.isOpen = !0)
//                 }, scope.$watch("isOpen", function(value) {
//                     value ? (scope.$broadcast("datepicker.focus"), scope.position = appendToBody ? $position.offset(element) : $position.position(element), scope.position.top = scope.position.top + element.prop("offsetHeight"), $document.bind("click", documentClickBind)) : $document.unbind("click", documentClickBind)
//                 }), scope.select = function(date) {
//                     if ("today" === date) {
//                         var today = new Date;
//                         angular.isDate(ngModel.$modelValue) ? (date = new Date(ngModel.$modelValue), date.setFullYear(today.getFullYear(), today.getMonth(), today.getDate())) : date = new Date(today.setHours(0, 0, 0, 0))
//                     }
//                     scope.dateSelection(date)
//                 }, scope.close = function() {
//                     scope.isOpen = !1, element[0].focus()
//                 };
//                 var $popup = $compile(popupEl)(scope);
//                 popupEl.remove(), appendToBody ? $document.find("body").append($popup) : element.after($popup), scope.$on("$destroy", function() {
//                     $popup.remove(), element.unbind("keydown", keydown), $document.unbind("click", documentClickBind)
//                 })
//             }
//         }
//     }]).directive("datepickerPopupWrap", function() {
//         return {
//             restrict: "EA",
//             replace: !0,
//             transclude: !0,
//             templateUrl: "template/datepicker/popup.html",
//             link: function(scope, element, attrs) {
//                 element.bind("click", function(event) {
//                     event.preventDefault(), event.stopPropagation()
//                 })
//             }
//         }
//     }), angular.module("ui.bootstrap.dropdown", []).constant("dropdownConfig", {
//         openClass: "open"
//     }).service("dropdownService", ["$document", function($document) {
//         var openScope = null;
//         this.open = function(dropdownScope) {
//             openScope || ($document.bind("click", closeDropdown), $document.bind("keydown", escapeKeyBind)), openScope && openScope !== dropdownScope && (openScope.isOpen = !1), openScope = dropdownScope
//         }, this.close = function(dropdownScope) {
//             openScope === dropdownScope && (openScope = null, $document.unbind("click", closeDropdown), $document.unbind("keydown", escapeKeyBind))
//         };
//         var closeDropdown = function(evt) {
//                 var toggleElement = openScope.getToggleElement();
//                 evt && toggleElement && toggleElement[0].contains(evt.target) || openScope.$apply(function() {
//                     openScope.isOpen = !1
//                 })
//             },
//             escapeKeyBind = function(evt) {
//                 27 === evt.which && (openScope.focusToggleElement(), closeDropdown())
//             }
//     }]).controller("DropdownController", ["$scope", "$attrs", "$parse", "dropdownConfig", "dropdownService", "$animate", function($scope, $attrs, $parse, dropdownConfig, dropdownService, $animate) {
//         var getIsOpen, self = this,
//             scope = $scope.$new(),
//             openClass = dropdownConfig.openClass,
//             setIsOpen = angular.noop,
//             toggleInvoker = $attrs.onToggle ? $parse($attrs.onToggle) : angular.noop;
//         this.init = function(element) {
//             self.$element = element, $attrs.isOpen && (getIsOpen = $parse($attrs.isOpen), setIsOpen = getIsOpen.assign, $scope.$watch(getIsOpen, function(value) {
//                 scope.isOpen = !!value
//             }))
//         }, this.toggle = function(open) {
//             return scope.isOpen = arguments.length ? !!open : !scope.isOpen
//         }, this.isOpen = function() {
//             return scope.isOpen
//         }, scope.getToggleElement = function() {
//             return self.toggleElement
//         }, scope.focusToggleElement = function() {
//             self.toggleElement && self.toggleElement[0].focus()
//         }, scope.$watch("isOpen", function(isOpen, wasOpen) {
//             $animate[isOpen ? "addClass" : "removeClass"](self.$element, openClass), isOpen ? (scope.focusToggleElement(), dropdownService.open(scope)) : dropdownService.close(scope), setIsOpen($scope, isOpen), angular.isDefined(isOpen) && isOpen !== wasOpen && toggleInvoker($scope, {
//                 open: !!isOpen
//             })
//         }), $scope.$on("$locationChangeSuccess", function() {
//             scope.isOpen = !1
//         }), $scope.$on("$destroy", function() {
//             scope.$destroy()
//         })
//     }]).directive("dropdown", function() {
//         return {
//             restrict: "CA",
//             controller: "DropdownController",
//             link: function(scope, element, attrs, dropdownCtrl) {
//                 dropdownCtrl.init(element)
//             }
//         }
//     }).directive("dropdownToggle", function() {
//         return {
//             restrict: "CA",
//             require: "?^dropdown",
//             link: function(scope, element, attrs, dropdownCtrl) {
//                 if (dropdownCtrl) {
//                     dropdownCtrl.toggleElement = element;
//                     var toggleDropdown = function(event) {
//                         event.preventDefault(), element.hasClass("disabled") || attrs.disabled || scope.$apply(function() {
//                             dropdownCtrl.toggle()
//                         })
//                     };
//                     element.bind("click", toggleDropdown), element.attr({
//                         "aria-haspopup": !0,
//                         "aria-expanded": !1
//                     }), scope.$watch(dropdownCtrl.isOpen, function(isOpen) {
//                         element.attr("aria-expanded", !!isOpen)
//                     }), scope.$on("$destroy", function() {
//                         element.unbind("click", toggleDropdown)
//                     })
//                 }
//             }
//         }
//     }), angular.module("ui.bootstrap.modal", ["ui.bootstrap.transition"]).factory("$$stackedMap", function() {
//         return {
//             createNew: function() {
//                 var stack = [];
//                 return {
//                     add: function(key, value) {
//                         stack.push({
//                             key: key,
//                             value: value
//                         })
//                     },
//                     get: function(key) {
//                         for (var i = 0; i < stack.length; i++)
//                             if (key == stack[i].key) return stack[i]
//                     },
//                     keys: function() {
//                         for (var keys = [], i = 0; i < stack.length; i++) keys.push(stack[i].key);
//                         return keys
//                     },
//                     top: function() {
//                         return stack[stack.length - 1]
//                     },
//                     remove: function(key) {
//                         for (var idx = -1, i = 0; i < stack.length; i++)
//                             if (key == stack[i].key) {
//                                 idx = i;
//                                 break
//                             }
//                         return stack.splice(idx, 1)[0]
//                     },
//                     removeTop: function() {
//                         return stack.splice(stack.length - 1, 1)[0]
//                     },
//                     length: function() {
//                         return stack.length
//                     }
//                 }
//             }
//         }
//     }).directive("modalBackdrop", ["$timeout", function($timeout) {
//         return {
//             restrict: "EA",
//             replace: !0,
//             templateUrl: "template/modal/backdrop.html",
//             link: function(scope, element, attrs) {
//                 scope.backdropClass = attrs.backdropClass || "", scope.animate = !1, $timeout(function() {
//                     scope.animate = !0
//                 })
//             }
//         }
//     }]).directive("modalWindow", ["$modalStack", "$timeout", function($modalStack, $timeout) {
//         return {
//             restrict: "EA",
//             scope: {
//                 index: "@",
//                 animate: "="
//             },
//             replace: !0,
//             transclude: !0,
//             templateUrl: function(tElement, tAttrs) {
//                 return tAttrs.templateUrl || "template/modal/window.html"
//             },
//             link: function(scope, element, attrs) {
//                 element.addClass(attrs.windowClass || ""), scope.size = attrs.size, $timeout(function() {
//                     scope.animate = !0, element[0].querySelectorAll("[autofocus]").length || element[0].focus()
//                 }), scope.close = function(evt) {
//                     var modal = $modalStack.getTop();
//                     modal && modal.value.backdrop && "static" != modal.value.backdrop && evt.target === evt.currentTarget && (evt.preventDefault(), evt.stopPropagation(), $modalStack.dismiss(modal.key, "backdrop click"))
//                 }
//             }
//         }
//     }]).directive("modalTransclude", function() {
//         return {
//             link: function($scope, $element, $attrs, controller, $transclude) {
//                 $transclude($scope.$parent, function(clone) {
//                     $element.empty(), $element.append(clone)
//                 })
//             }
//         }
//     }).factory("$modalStack", ["$transition", "$timeout", "$document", "$compile", "$rootScope", "$$stackedMap", function($transition, $timeout, $document, $compile, $rootScope, $$stackedMap) {
//         function backdropIndex() {
//             for (var topBackdropIndex = -1, opened = openedWindows.keys(), i = 0; i < opened.length; i++) openedWindows.get(opened[i]).value.backdrop && (topBackdropIndex = i);
//             return topBackdropIndex
//         }

//         function removeModalWindow(modalInstance) {
//             var body = $document.find("body").eq(0),
//                 modalWindow = openedWindows.get(modalInstance).value;
//             openedWindows.remove(modalInstance), removeAfterAnimate(modalWindow.modalDomEl, modalWindow.modalScope, 300, function() {
//                 modalWindow.modalScope.$destroy(), body.toggleClass(OPENED_MODAL_CLASS, openedWindows.length() > 0), checkRemoveBackdrop()
//             })
//         }

//         function checkRemoveBackdrop() {
//             if (backdropDomEl && backdropIndex() == -1) {
//                 var backdropScopeRef = backdropScope;
//                 removeAfterAnimate(backdropDomEl, backdropScope, 150, function() {
//                     backdropScopeRef.$destroy(), backdropScopeRef = null
//                 }), backdropDomEl = void 0, backdropScope = void 0
//             }
//         }

//         function removeAfterAnimate(domEl, scope, emulateTime, done) {
//             function afterAnimating() {
//                 afterAnimating.done || (afterAnimating.done = !0, domEl.remove(), done && done())
//             }
//             scope.animate = !1;
//             var transitionEndEventName = $transition.transitionEndEventName;
//             if (transitionEndEventName) {
//                 var timeout = $timeout(afterAnimating, emulateTime);
//                 domEl.bind(transitionEndEventName, function() {
//                     $timeout.cancel(timeout), afterAnimating(), scope.$apply()
//                 })
//             } else $timeout(afterAnimating)
//         }
//         var backdropDomEl, backdropScope, OPENED_MODAL_CLASS = "modal-open",
//             openedWindows = $$stackedMap.createNew(),
//             $modalStack = {};
//         return $rootScope.$watch(backdropIndex, function(newBackdropIndex) {
//             backdropScope && (backdropScope.index = newBackdropIndex)
//         }), $document.bind("keydown", function(evt) {
//             var modal;
//             27 === evt.which && (modal = openedWindows.top(), modal && modal.value.keyboard && (evt.preventDefault(), $rootScope.$apply(function() {
//                 $modalStack.dismiss(modal.key, "escape key press")
//             })))
//         }), $modalStack.open = function(modalInstance, modal) {
//             openedWindows.add(modalInstance, {
//                 deferred: modal.deferred,
//                 modalScope: modal.scope,
//                 backdrop: modal.backdrop,
//                 keyboard: modal.keyboard
//             });
//             var body = $document.find("body").eq(0),
//                 currBackdropIndex = backdropIndex();
//             if (currBackdropIndex >= 0 && !backdropDomEl) {
//                 backdropScope = $rootScope.$new(!0), backdropScope.index = currBackdropIndex;
//                 var angularBackgroundDomEl = angular.element("<div modal-backdrop></div>");
//                 angularBackgroundDomEl.attr("backdrop-class", modal.backdropClass), backdropDomEl = $compile(angularBackgroundDomEl)(backdropScope), body.append(backdropDomEl)
//             }
//             var angularDomEl = angular.element("<div modal-window></div>");
//             angularDomEl.attr({
//                 "template-url": modal.windowTemplateUrl,
//                 "window-class": modal.windowClass,
//                 size: modal.size,
//                 index: openedWindows.length() - 1,
//                 animate: "animate"
//             }).html(modal.content);
//             var modalDomEl = $compile(angularDomEl)(modal.scope);
//             openedWindows.top().value.modalDomEl = modalDomEl, body.append(modalDomEl), body.addClass(OPENED_MODAL_CLASS)
//         }, $modalStack.close = function(modalInstance, result) {
//             var modalWindow = openedWindows.get(modalInstance);
//             modalWindow && (modalWindow.value.deferred.resolve(result), removeModalWindow(modalInstance))
//         }, $modalStack.dismiss = function(modalInstance, reason) {
//             var modalWindow = openedWindows.get(modalInstance);
//             modalWindow && (modalWindow.value.deferred.reject(reason), removeModalWindow(modalInstance))
//         }, $modalStack.dismissAll = function(reason) {
//             for (var topModal = this.getTop(); topModal;) this.dismiss(topModal.key, reason), topModal = this.getTop()
//         }, $modalStack.getTop = function() {
//             return openedWindows.top()
//         }, $modalStack
//     }]).provider("$modal", function() {
//         var $modalProvider = {
//             options: {
//                 backdrop: !0,
//                 keyboard: !0
//             },
//             $get: ["$injector", "$rootScope", "$q", "$http", "$templateCache", "$controller", "$modalStack", function($injector, $rootScope, $q, $http, $templateCache, $controller, $modalStack) {
//                 function getTemplatePromise(options) {
//                     return options.template ? $q.when(options.template) : $http.get(angular.isFunction(options.templateUrl) ? options.templateUrl() : options.templateUrl, {
//                         cache: $templateCache
//                     }).then(function(result) {
//                         return result.data
//                     })
//                 }

//                 function getResolvePromises(resolves) {
//                     var promisesArr = [];
//                     return angular.forEach(resolves, function(value) {
//                         (angular.isFunction(value) || angular.isArray(value)) && promisesArr.push($q.when($injector.invoke(value)))
//                     }), promisesArr
//                 }
//                 var $modal = {};
//                 return $modal.open = function(modalOptions) {
//                     var modalResultDeferred = $q.defer(),
//                         modalOpenedDeferred = $q.defer(),
//                         modalInstance = {
//                             result: modalResultDeferred.promise,
//                             opened: modalOpenedDeferred.promise,
//                             close: function(result) {
//                                 $modalStack.close(modalInstance, result)
//                             },
//                             dismiss: function(reason) {
//                                 $modalStack.dismiss(modalInstance, reason)
//                             }
//                         };
//                     if (modalOptions = angular.extend({}, $modalProvider.options, modalOptions), modalOptions.resolve = modalOptions.resolve || {}, !modalOptions.template && !modalOptions.templateUrl) throw new Error("One of template or templateUrl options is required.");
//                     var templateAndResolvePromise = $q.all([getTemplatePromise(modalOptions)].concat(getResolvePromises(modalOptions.resolve)));
//                     return templateAndResolvePromise.then(function(tplAndVars) {
//                         var modalScope = (modalOptions.scope || $rootScope).$new();
//                         modalScope.$close = modalInstance.close, modalScope.$dismiss = modalInstance.dismiss;
//                         var ctrlInstance, ctrlLocals = {},
//                             resolveIter = 1;
//                         modalOptions.controller && (ctrlLocals.$scope = modalScope, ctrlLocals.$modalInstance = modalInstance, angular.forEach(modalOptions.resolve, function(value, key) {
//                             ctrlLocals[key] = tplAndVars[resolveIter++]
//                         }), ctrlInstance = $controller(modalOptions.controller, ctrlLocals), modalOptions.controllerAs && (modalScope[modalOptions.controllerAs] = ctrlInstance)), $modalStack.open(modalInstance, {
//                             scope: modalScope,
//                             deferred: modalResultDeferred,
//                             content: tplAndVars[0],
//                             backdrop: modalOptions.backdrop,
//                             keyboard: modalOptions.keyboard,
//                             backdropClass: modalOptions.backdropClass,
//                             windowClass: modalOptions.windowClass,
//                             windowTemplateUrl: modalOptions.windowTemplateUrl,
//                             size: modalOptions.size
//                         })
//                     }, function(reason) {
//                         modalResultDeferred.reject(reason)
//                     }), templateAndResolvePromise.then(function() {
//                         modalOpenedDeferred.resolve(!0)
//                     }, function() {
//                         modalOpenedDeferred.reject(!1)
//                     }), modalInstance
//                 }, $modal
//             }]
//         };
//         return $modalProvider
//     }), angular.module("ui.bootstrap.pagination", []).controller("PaginationController", ["$scope", "$attrs", "$parse", function($scope, $attrs, $parse) {
//         var self = this,
//             ngModelCtrl = {
//                 $setViewValue: angular.noop
//             },
//             setNumPages = $attrs.numPages ? $parse($attrs.numPages).assign : angular.noop;
//         this.init = function(ngModelCtrl_, config) {
//             ngModelCtrl = ngModelCtrl_, this.config = config, ngModelCtrl.$render = function() {
//                 self.render()
//             }, $attrs.itemsPerPage ? $scope.$parent.$watch($parse($attrs.itemsPerPage), function(value) {
//                 self.itemsPerPage = parseInt(value, 10), $scope.totalPages = self.calculateTotalPages()
//             }) : this.itemsPerPage = config.itemsPerPage
//         }, this.calculateTotalPages = function() {
//             var totalPages = this.itemsPerPage < 1 ? 1 : Math.ceil($scope.totalItems / this.itemsPerPage);
//             return Math.max(totalPages || 0, 1)
//         }, this.render = function() {
//             $scope.page = parseInt(ngModelCtrl.$viewValue, 10) || 1
//         }, $scope.selectPage = function(page) {
//             $scope.page !== page && page > 0 && page <= $scope.totalPages && (ngModelCtrl.$setViewValue(page), ngModelCtrl.$render())
//         }, $scope.getText = function(key) {
//             return $scope[key + "Text"] || self.config[key + "Text"]
//         }, $scope.noPrevious = function() {
//             return 1 === $scope.page
//         }, $scope.noNext = function() {
//             return $scope.page === $scope.totalPages
//         }, $scope.$watch("totalItems", function() {
//             $scope.totalPages = self.calculateTotalPages()
//         }), $scope.$watch("totalPages", function(value) {
//             setNumPages($scope.$parent, value), $scope.page > value ? $scope.selectPage(value) : ngModelCtrl.$render()
//         })
//     }]).constant("paginationConfig", {
//         itemsPerPage: 10,
//         boundaryLinks: !1,
//         directionLinks: !0,
//         firstText: "First",
//         previousText: "Previous",
//         nextText: "Next",
//         lastText: "Last",
//         rotate: !0
//     }).directive("pagination", ["$parse", "paginationConfig", function($parse, paginationConfig) {
//         return {
//             restrict: "EA",
//             scope: {
//                 totalItems: "=",
//                 firstText: "@",
//                 previousText: "@",
//                 nextText: "@",
//                 lastText: "@"
//             },
//             require: ["pagination", "?ngModel"],
//             controller: "PaginationController",
//             templateUrl: "template/pagination/pagination.html",
//             replace: !0,
//             link: function(scope, element, attrs, ctrls) {
//                 function makePage(number, text, isActive) {
//                     return {
//                         number: number,
//                         text: text,
//                         active: isActive
//                     }
//                 }

//                 function getPages(currentPage, totalPages) {
//                     var pages = [],
//                         startPage = 1,
//                         endPage = totalPages,
//                         isMaxSized = angular.isDefined(maxSize) && maxSize < totalPages;
//                     isMaxSized && (rotate ? (startPage = Math.max(currentPage - Math.floor(maxSize / 2), 1), endPage = startPage + maxSize - 1, endPage > totalPages && (endPage = totalPages, startPage = endPage - maxSize + 1)) : (startPage = (Math.ceil(currentPage / maxSize) - 1) * maxSize + 1, endPage = Math.min(startPage + maxSize - 1, totalPages)));
//                     for (var number = startPage; number <= endPage; number++) {
//                         var page = makePage(number, number, number === currentPage);
//                         pages.push(page)
//                     }
//                     if (isMaxSized && !rotate) {
//                         if (startPage > 1) {
//                             var previousPageSet = makePage(startPage - 1, "...", !1);
//                             pages.unshift(previousPageSet)
//                         }
//                         if (endPage < totalPages) {
//                             var nextPageSet = makePage(endPage + 1, "...", !1);
//                             pages.push(nextPageSet)
//                         }
//                     }
//                     return pages
//                 }
//                 var paginationCtrl = ctrls[0],
//                     ngModelCtrl = ctrls[1];
//                 if (ngModelCtrl) {
//                     var maxSize = angular.isDefined(attrs.maxSize) ? scope.$parent.$eval(attrs.maxSize) : paginationConfig.maxSize,
//                         rotate = angular.isDefined(attrs.rotate) ? scope.$parent.$eval(attrs.rotate) : paginationConfig.rotate;
//                     scope.boundaryLinks = angular.isDefined(attrs.boundaryLinks) ? scope.$parent.$eval(attrs.boundaryLinks) : paginationConfig.boundaryLinks, scope.directionLinks = angular.isDefined(attrs.directionLinks) ? scope.$parent.$eval(attrs.directionLinks) : paginationConfig.directionLinks, paginationCtrl.init(ngModelCtrl, paginationConfig), attrs.maxSize && scope.$parent.$watch($parse(attrs.maxSize), function(value) {
//                         maxSize = parseInt(value, 10), paginationCtrl.render()
//                     });
//                     var originalRender = paginationCtrl.render;
//                     paginationCtrl.render = function() {
//                         originalRender(), scope.page > 0 && scope.page <= scope.totalPages && (scope.pages = getPages(scope.page, scope.totalPages))
//                     }
//                 }
//             }
//         }
//     }]).constant("pagerConfig", {
//         itemsPerPage: 10,
//         previousText: "\xab Previous",
//         nextText: "Next \xbb",
//         align: !0
//     }).directive("pager", ["pagerConfig", function(pagerConfig) {
//         return {
//             restrict: "EA",
//             scope: {
//                 totalItems: "=",
//                 previousText: "@",
//                 nextText: "@"
//             },
//             require: ["pager", "?ngModel"],
//             controller: "PaginationController",
//             templateUrl: "template/pagination/pager.html",
//             replace: !0,
//             link: function(scope, element, attrs, ctrls) {
//                 var paginationCtrl = ctrls[0],
//                     ngModelCtrl = ctrls[1];
//                 ngModelCtrl && (scope.align = angular.isDefined(attrs.align) ? scope.$parent.$eval(attrs.align) : pagerConfig.align, paginationCtrl.init(ngModelCtrl, pagerConfig))
//             }
//         }
//     }]), angular.module("ui.bootstrap.tooltip", ["ui.bootstrap.position", "ui.bootstrap.bindHtml"]).provider("$tooltip", function() {
//         function snake_case(name) {
//             var regexp = /[A-Z]/g,
//                 separator = "-";
//             return name.replace(regexp, function(letter, pos) {
//                 return (pos ? separator : "") + letter.toLowerCase()
//             })
//         }
//         var defaultOptions = {
//                 placement: "top",
//                 animation: !0,
//                 popupDelay: 0
//             },
//             triggerMap = {
//                 mouseenter: "mouseleave",
//                 click: "click",
//                 focus: "blur"
//             },
//             globalOptions = {};
//         this.options = function(value) {
//             angular.extend(globalOptions, value)
//         }, this.setTriggers = function(triggers) {
//             angular.extend(triggerMap, triggers)
//         }, this.$get = ["$window", "$compile", "$timeout", "$parse", "$document", "$position", "$interpolate", function($window, $compile, $timeout, $parse, $document, $position, $interpolate) {
//             return function(type, prefix, defaultTriggerShow) {
//                 function getTriggers(trigger) {
//                     var show = trigger || options.trigger || defaultTriggerShow,
//                         hide = triggerMap[show] || show;
//                     return {
//                         show: show,
//                         hide: hide
//                     }
//                 }
//                 var options = angular.extend({}, defaultOptions, globalOptions),
//                     directiveName = snake_case(type),
//                     startSym = $interpolate.startSymbol(),
//                     endSym = $interpolate.endSymbol(),
//                     template = "<div " + directiveName + '-popup title="' + startSym + "tt_title" + endSym + '" content="' + startSym + "tt_content" + endSym + '" placement="' + startSym + "tt_placement" + endSym + '" animation="tt_animation" is-open="tt_isOpen"></div>';
//                 return {
//                     restrict: "EA",
//                     scope: !0,
//                     compile: function(tElem, tAttrs) {
//                         var tooltipLinker = $compile(template);
//                         return function(scope, element, attrs) {
//                             function toggleTooltipBind() {
//                                 scope.tt_isOpen ? hideTooltipBind() : showTooltipBind()
//                             }

//                             function showTooltipBind() {
//                                 hasEnableExp && !scope.$eval(attrs[prefix + "Enable"]) || (scope.tt_popupDelay ? popupTimeout || (popupTimeout = $timeout(show, scope.tt_popupDelay, !1), popupTimeout.then(function(reposition) {
//                                     reposition()
//                                 })) : show()())
//                             }

//                             function hideTooltipBind() {
//                                 scope.$apply(function() {
//                                     hide()
//                                 })
//                             }

//                             function show() {
//                                 return popupTimeout = null, transitionTimeout && ($timeout.cancel(transitionTimeout), transitionTimeout = null), scope.tt_content ? (createTooltip(), tooltip.css({
//                                     top: 0,
//                                     left: 0,
//                                     display: "block"
//                                 }), appendToBody ? $document.find("body").append(tooltip) : element.after(tooltip), positionTooltip(), scope.tt_isOpen = !0, scope.$digest(), positionTooltip) : angular.noop
//                             }

//                             function hide() {
//                                 scope.tt_isOpen = !1, $timeout.cancel(popupTimeout), popupTimeout = null, scope.tt_animation ? transitionTimeout || (transitionTimeout = $timeout(removeTooltip, 500)) : removeTooltip()
//                             }

//                             function createTooltip() {
//                                 tooltip && removeTooltip(), tooltip = tooltipLinker(scope, function() {}), scope.$digest()
//                             }

//                             function removeTooltip() {
//                                 transitionTimeout = null, tooltip && (tooltip.remove(), tooltip = null)
//                             }
//                             var tooltip, transitionTimeout, popupTimeout, appendToBody = !!angular.isDefined(options.appendToBody) && options.appendToBody,
//                                 triggers = getTriggers(void 0),
//                                 hasEnableExp = angular.isDefined(attrs[prefix + "Enable"]),
//                                 positionTooltip = function() {
//                                     var ttPosition = $position.positionElements(element, tooltip, scope.tt_placement, appendToBody);
//                                     ttPosition.top += "px", ttPosition.left += "px", tooltip.css(ttPosition)
//                                 };
//                             scope.tt_isOpen = !1, attrs.$observe(type, function(val) {
//                                 scope.tt_content = val, !val && scope.tt_isOpen && hide()
//                             }), attrs.$observe(prefix + "Title", function(val) {
//                                 scope.tt_title = val
//                             }), attrs.$observe(prefix + "Placement", function(val) {
//                                 scope.tt_placement = angular.isDefined(val) ? val : options.placement
//                             }), attrs.$observe(prefix + "PopupDelay", function(val) {
//                                 var delay = parseInt(val, 10);
//                                 scope.tt_popupDelay = isNaN(delay) ? options.popupDelay : delay
//                             });
//                             var unregisterTriggers = function() {
//                                 element.unbind(triggers.show, showTooltipBind), element.unbind(triggers.hide, hideTooltipBind)
//                             };
//                             attrs.$observe(prefix + "Trigger", function(val) {
//                                 unregisterTriggers(), triggers = getTriggers(val), triggers.show === triggers.hide ? element.bind(triggers.show, toggleTooltipBind) : (element.bind(triggers.show, showTooltipBind), element.bind(triggers.hide, hideTooltipBind))
//                             });
//                             var animation = scope.$eval(attrs[prefix + "Animation"]);
//                             scope.tt_animation = angular.isDefined(animation) ? !!animation : options.animation, attrs.$observe(prefix + "AppendToBody", function(val) {
//                                 appendToBody = angular.isDefined(val) ? $parse(val)(scope) : appendToBody
//                             }), appendToBody && scope.$on("$locationChangeSuccess", function() {
//                                 scope.tt_isOpen && hide()
//                             }), scope.$on("$destroy", function() {
//                                 $timeout.cancel(transitionTimeout), $timeout.cancel(popupTimeout), unregisterTriggers(), removeTooltip()
//                             })
//                         }
//                     }
//                 }
//             }
//         }]
//     }).directive("tooltipPopup", function() {
//         return {
//             restrict: "EA",
//             replace: !0,
//             scope: {
//                 content: "@",
//                 placement: "@",
//                 animation: "&",
//                 isOpen: "&"
//             },
//             templateUrl: "template/tooltip/tooltip-popup.html"
//         }
//     }).directive("tooltip", ["$tooltip", function($tooltip) {
//         return $tooltip("tooltip", "tooltip", "mouseenter")
//     }]).directive("tooltipHtmlUnsafePopup", function() {
//         return {
//             restrict: "EA",
//             replace: !0,
//             scope: {
//                 content: "@",
//                 placement: "@",
//                 animation: "&",
//                 isOpen: "&"
//             },
//             templateUrl: "template/tooltip/tooltip-html-unsafe-popup.html"
//         }
//     }).directive("tooltipHtmlUnsafe", ["$tooltip", function($tooltip) {
//         return $tooltip("tooltipHtmlUnsafe", "tooltip", "mouseenter")
//     }]), angular.module("ui.bootstrap.popover", ["ui.bootstrap.tooltip"]).directive("popoverPopup", function() {
//         return {
//             restrict: "EA",
//             replace: !0,
//             scope: {
//                 title: "@",
//                 content: "@",
//                 placement: "@",
//                 animation: "&",
//                 isOpen: "&"
//             },
//             templateUrl: "template/popover/popover.html"
//         }
//     }).directive("popover", ["$tooltip", function($tooltip) {
//         return $tooltip("popover", "popover", "click")
//     }]), angular.module("ui.bootstrap.progressbar", []).constant("progressConfig", {
//         animate: !0,
//         max: 100
//     }).controller("ProgressController", ["$scope", "$attrs", "progressConfig", function($scope, $attrs, progressConfig) {
//         var self = this,
//             animate = angular.isDefined($attrs.animate) ? $scope.$parent.$eval($attrs.animate) : progressConfig.animate;
//         this.bars = [], $scope.max = angular.isDefined($attrs.max) ? $scope.$parent.$eval($attrs.max) : progressConfig.max, this.addBar = function(bar, element) {
//             animate || element.css({
//                 transition: "none"
//             }), this.bars.push(bar), bar.$watch("value", function(value) {
//                 bar.percent = +(100 * value / $scope.max).toFixed(2)
//             }), bar.$on("$destroy", function() {
//                 element = null, self.removeBar(bar)
//             })
//         }, this.removeBar = function(bar) {
//             this.bars.splice(this.bars.indexOf(bar), 1)
//         }
//     }]).directive("progress", function() {
//         return {
//             restrict: "EA",
//             replace: !0,
//             transclude: !0,
//             controller: "ProgressController",
//             require: "progress",
//             scope: {},
//             templateUrl: "template/progressbar/progress.html"
//         }
//     }).directive("bar", function() {
//         return {
//             restrict: "EA",
//             replace: !0,
//             transclude: !0,
//             require: "^progress",
//             scope: {
//                 value: "=",
//                 type: "@"
//             },
//             templateUrl: "template/progressbar/bar.html",
//             link: function(scope, element, attrs, progressCtrl) {
//                 progressCtrl.addBar(scope, element)
//             }
//         }
//     }).directive("progressbar", function() {
//         return {
//             restrict: "EA",
//             replace: !0,
//             transclude: !0,
//             controller: "ProgressController",
//             scope: {
//                 value: "=",
//                 type: "@"
//             },
//             templateUrl: "template/progressbar/progressbar.html",
//             link: function(scope, element, attrs, progressCtrl) {
//                 progressCtrl.addBar(scope, angular.element(element.children()[0]))
//             }
//         }
//     }), angular.module("ui.bootstrap.rating", []).constant("ratingConfig", {
//         max: 5,
//         stateOn: null,
//         stateOff: null
//     }).controller("RatingController", ["$scope", "$attrs", "ratingConfig", function($scope, $attrs, ratingConfig) {
//         var ngModelCtrl = {
//             $setViewValue: angular.noop
//         };
//         this.init = function(ngModelCtrl_) {
//             ngModelCtrl = ngModelCtrl_, ngModelCtrl.$render = this.render, this.stateOn = angular.isDefined($attrs.stateOn) ? $scope.$parent.$eval($attrs.stateOn) : ratingConfig.stateOn, this.stateOff = angular.isDefined($attrs.stateOff) ? $scope.$parent.$eval($attrs.stateOff) : ratingConfig.stateOff;
//             var ratingStates = angular.isDefined($attrs.ratingStates) ? $scope.$parent.$eval($attrs.ratingStates) : new Array(angular.isDefined($attrs.max) ? $scope.$parent.$eval($attrs.max) : ratingConfig.max);
//             $scope.range = this.buildTemplateObjects(ratingStates)
//         }, this.buildTemplateObjects = function(states) {
//             for (var i = 0, n = states.length; i < n; i++) states[i] = angular.extend({
//                 index: i
//             }, {
//                 stateOn: this.stateOn,
//                 stateOff: this.stateOff
//             }, states[i]);
//             return states
//         }, $scope.rate = function(value) {
//             !$scope.readonly && value >= 0 && value <= $scope.range.length && (ngModelCtrl.$setViewValue(value), ngModelCtrl.$render())
//         }, $scope.enter = function(value) {
//             $scope.readonly || ($scope.value = value), $scope.onHover({
//                 value: value
//             })
//         }, $scope.reset = function() {
//             $scope.value = ngModelCtrl.$viewValue, $scope.onLeave()
//         }, $scope.onKeydown = function(evt) {
//             /(37|38|39|40)/.test(evt.which) && (evt.preventDefault(), evt.stopPropagation(), $scope.rate($scope.value + (38 === evt.which || 39 === evt.which ? 1 : -1)))
//         }, this.render = function() {
//             $scope.value = ngModelCtrl.$viewValue
//         }
//     }]).directive("rating", function() {
//         return {
//             restrict: "EA",
//             require: ["rating", "ngModel"],
//             scope: {
//                 readonly: "=?",
//                 onHover: "&",
//                 onLeave: "&"
//             },
//             controller: "RatingController",
//             templateUrl: "template/rating/rating.html",
//             replace: !0,
//             link: function(scope, element, attrs, ctrls) {
//                 var ratingCtrl = ctrls[0],
//                     ngModelCtrl = ctrls[1];
//                 ngModelCtrl && ratingCtrl.init(ngModelCtrl)
//             }
//         }
//     }), angular.module("ui.bootstrap.tabs", []).controller("TabsetController", ["$scope", function($scope) {
//         var ctrl = this,
//             tabs = ctrl.tabs = $scope.tabs = [];
//         ctrl.select = function(selectedTab) {
//             angular.forEach(tabs, function(tab) {
//                 tab.active && tab !== selectedTab && (tab.active = !1, tab.onDeselect())
//             }), selectedTab.active = !0, selectedTab.onSelect()
//         }, ctrl.addTab = function(tab) {
//             tabs.push(tab), 1 === tabs.length ? tab.active = !0 : tab.active && ctrl.select(tab)
//         }, ctrl.removeTab = function(tab) {
//             var index = tabs.indexOf(tab);
//             if (tab.active && tabs.length > 1) {
//                 var newActiveIndex = index == tabs.length - 1 ? index - 1 : index + 1;
//                 ctrl.select(tabs[newActiveIndex])
//             }
//             tabs.splice(index, 1)
//         }
//     }]).directive("tabset", function() {
//         return {
//             restrict: "EA",
//             transclude: !0,
//             replace: !0,
//             scope: {
//                 type: "@"
//             },
//             controller: "TabsetController",
//             templateUrl: "template/tabs/tabset.html",
//             link: function(scope, element, attrs) {
//                 scope.vertical = !!angular.isDefined(attrs.vertical) && scope.$parent.$eval(attrs.vertical), scope.justified = !!angular.isDefined(attrs.justified) && scope.$parent.$eval(attrs.justified)
//             }
//         }
//     }).directive("tab", ["$parse", function($parse) {
//         return {
//             require: "^tabset",
//             restrict: "EA",
//             replace: !0,
//             templateUrl: "template/tabs/tab.html",
//             transclude: !0,
//             scope: {
//                 active: "=?",
//                 heading: "@",
//                 onSelect: "&select",
//                 onDeselect: "&deselect"
//             },
//             controller: function() {},
//             compile: function(elm, attrs, transclude) {
//                 return function(scope, elm, attrs, tabsetCtrl) {
//                     scope.$watch("active", function(active) {
//                         active && tabsetCtrl.select(scope)
//                     }), scope.disabled = !1, attrs.disabled && scope.$parent.$watch($parse(attrs.disabled), function(value) {
//                         scope.disabled = !!value
//                     }), scope.select = function() {
//                         scope.disabled || (scope.active = !0)
//                     }, tabsetCtrl.addTab(scope), scope.$on("$destroy", function() {
//                         tabsetCtrl.removeTab(scope)
//                     }), scope.$transcludeFn = transclude
//                 }
//             }
//         }
//     }]).directive("tabHeadingTransclude", [function() {
//         return {
//             restrict: "A",
//             require: "^tab",
//             link: function(scope, elm, attrs, tabCtrl) {
//                 scope.$watch("headingElement", function(heading) {
//                     heading && (elm.html(""), elm.append(heading))
//                 })
//             }
//         }
//     }]).directive("tabContentTransclude", function() {
//         function isTabHeading(node) {
//             return node.tagName && (node.hasAttribute("tab-heading") || node.hasAttribute("data-tab-heading") || "tab-heading" === node.tagName.toLowerCase() || "data-tab-heading" === node.tagName.toLowerCase())
//         }
//         return {
//             restrict: "A",
//             require: "^tabset",
//             link: function(scope, elm, attrs) {
//                 var tab = scope.$eval(attrs.tabContentTransclude);
//                 tab.$transcludeFn(tab.$parent, function(contents) {
//                     angular.forEach(contents, function(node) {
//                         isTabHeading(node) ? tab.headingElement = node : elm.append(node)
//                     })
//                 })
//             }
//         }
//     }), angular.module("ui.bootstrap.timepicker", []).constant("timepickerConfig", {
//         hourStep: 1,
//         minuteStep: 1,
//         showMeridian: !0,
//         meridians: null,
//         readonlyInput: !1,
//         mousewheel: !0
//     }).controller("TimepickerController", ["$scope", "$attrs", "$parse", "$log", "$locale", "timepickerConfig", function($scope, $attrs, $parse, $log, $locale, timepickerConfig) {
//         function getHoursFromTemplate() {
//             var hours = parseInt($scope.hours, 10),
//                 valid = $scope.showMeridian ? hours > 0 && hours < 13 : hours >= 0 && hours < 24;
//             if (valid) return $scope.showMeridian && (12 === hours && (hours = 0), $scope.meridian === meridians[1] && (hours += 12)), hours
//         }

//         function getMinutesFromTemplate() {
//             var minutes = parseInt($scope.minutes, 10);
//             return minutes >= 0 && minutes < 60 ? minutes : void 0
//         }

//         function pad(value) {
//             return angular.isDefined(value) && value.toString().length < 2 ? "0" + value : value
//         }

//         function refresh(keyboardChange) {
//             makeValid(), ngModelCtrl.$setViewValue(new Date(selected)), updateTemplate(keyboardChange)
//         }

//         function makeValid() {
//             ngModelCtrl.$setValidity("time", !0), $scope.invalidHours = !1, $scope.invalidMinutes = !1
//         }

//         function updateTemplate(keyboardChange) {
//             var hours = selected.getHours(),
//                 minutes = selected.getMinutes();
//             $scope.showMeridian && (hours = 0 === hours || 12 === hours ? 12 : hours % 12), $scope.hours = "h" === keyboardChange ? hours : pad(hours), $scope.minutes = "m" === keyboardChange ? minutes : pad(minutes), $scope.meridian = selected.getHours() < 12 ? meridians[0] : meridians[1]
//         }

//         function addMinutes(minutes) {
//             var dt = new Date(selected.getTime() + 6e4 * minutes);
//             selected.setHours(dt.getHours(), dt.getMinutes()), refresh()
//         }
//         var selected = new Date,
//             ngModelCtrl = {
//                 $setViewValue: angular.noop
//             },
//             meridians = angular.isDefined($attrs.meridians) ? $scope.$parent.$eval($attrs.meridians) : timepickerConfig.meridians || $locale.DATETIME_FORMATS.AMPMS;
//         this.init = function(ngModelCtrl_, inputs) {
//             ngModelCtrl = ngModelCtrl_, ngModelCtrl.$render = this.render;
//             var hoursInputEl = inputs.eq(0),
//                 minutesInputEl = inputs.eq(1),
//                 mousewheel = angular.isDefined($attrs.mousewheel) ? $scope.$parent.$eval($attrs.mousewheel) : timepickerConfig.mousewheel;
//             mousewheel && this.setupMousewheelEvents(hoursInputEl, minutesInputEl), $scope.readonlyInput = angular.isDefined($attrs.readonlyInput) ? $scope.$parent.$eval($attrs.readonlyInput) : timepickerConfig.readonlyInput, this.setupInputEvents(hoursInputEl, minutesInputEl)
//         };
//         var hourStep = timepickerConfig.hourStep;
//         $attrs.hourStep && $scope.$parent.$watch($parse($attrs.hourStep), function(value) {
//             hourStep = parseInt(value, 10)
//         });
//         var minuteStep = timepickerConfig.minuteStep;
//         $attrs.minuteStep && $scope.$parent.$watch($parse($attrs.minuteStep), function(value) {
//             minuteStep = parseInt(value, 10)
//         }), $scope.showMeridian = timepickerConfig.showMeridian, $attrs.showMeridian && $scope.$parent.$watch($parse($attrs.showMeridian), function(value) {
//             if ($scope.showMeridian = !!value, ngModelCtrl.$error.time) {
//                 var hours = getHoursFromTemplate(),
//                     minutes = getMinutesFromTemplate();
//                 angular.isDefined(hours) && angular.isDefined(minutes) && (selected.setHours(hours), refresh())
//             } else updateTemplate()
//         }), this.setupMousewheelEvents = function(hoursInputEl, minutesInputEl) {
//             var isScrollingUp = function(e) {
//                 e.originalEvent && (e = e.originalEvent);
//                 var delta = e.wheelDelta ? e.wheelDelta : -e.deltaY;
//                 return e.detail || delta > 0
//             };
//             hoursInputEl.bind("mousewheel wheel", function(e) {
//                 $scope.$apply(isScrollingUp(e) ? $scope.incrementHours() : $scope.decrementHours()), e.preventDefault()
//             }), minutesInputEl.bind("mousewheel wheel", function(e) {
//                 $scope.$apply(isScrollingUp(e) ? $scope.incrementMinutes() : $scope.decrementMinutes()), e.preventDefault()
//             })
//         }, this.setupInputEvents = function(hoursInputEl, minutesInputEl) {
//             if ($scope.readonlyInput) return $scope.updateHours = angular.noop, void($scope.updateMinutes = angular.noop);
//             var invalidate = function(invalidHours, invalidMinutes) {
//                 ngModelCtrl.$setViewValue(null), ngModelCtrl.$setValidity("time", !1), angular.isDefined(invalidHours) && ($scope.invalidHours = invalidHours), angular.isDefined(invalidMinutes) && ($scope.invalidMinutes = invalidMinutes)
//             };
//             $scope.updateHours = function() {
//                 var hours = getHoursFromTemplate();
//                 angular.isDefined(hours) ? (selected.setHours(hours), refresh("h")) : invalidate(!0)
//             }, hoursInputEl.bind("blur", function(e) {
//                 !$scope.invalidHours && $scope.hours < 10 && $scope.$apply(function() {
//                     $scope.hours = pad($scope.hours)
//                 })
//             }), $scope.updateMinutes = function() {
//                 var minutes = getMinutesFromTemplate();
//                 angular.isDefined(minutes) ? (selected.setMinutes(minutes), refresh("m")) : invalidate(void 0, !0)
//             }, minutesInputEl.bind("blur", function(e) {
//                 !$scope.invalidMinutes && $scope.minutes < 10 && $scope.$apply(function() {
//                     $scope.minutes = pad($scope.minutes)
//                 })
//             })
//         }, this.render = function() {
//             var date = ngModelCtrl.$modelValue ? new Date(ngModelCtrl.$modelValue) : null;
//             isNaN(date) ? (ngModelCtrl.$setValidity("time", !1), $log.error('Timepicker directive: "ng-model" value must be a Date object, a number of milliseconds since 01.01.1970 or a string representing an RFC2822 or ISO 8601 date.')) : (date && (selected = date), makeValid(), updateTemplate())
//         }, $scope.incrementHours = function() {
//             addMinutes(60 * hourStep)
//         }, $scope.decrementHours = function() {
//             addMinutes(60 * -hourStep)
//         }, $scope.incrementMinutes = function() {
//             addMinutes(minuteStep)
//         }, $scope.decrementMinutes = function() {
//             addMinutes(-minuteStep)
//         }, $scope.toggleMeridian = function() {
//             addMinutes(720 * (selected.getHours() < 12 ? 1 : -1))
//         }
//     }]).directive("timepicker", function() {
//         return {
//             restrict: "EA",
//             require: ["timepicker", "?^ngModel"],
//             controller: "TimepickerController",
//             replace: !0,
//             scope: {},
//             templateUrl: "template/timepicker/timepicker.html",
//             link: function(scope, element, attrs, ctrls) {
//                 var timepickerCtrl = ctrls[0],
//                     ngModelCtrl = ctrls[1];
//                 ngModelCtrl && timepickerCtrl.init(ngModelCtrl, element.find("input"))
//             }
//         }
//     }), angular.module("ui.bootstrap.typeahead", ["ui.bootstrap.position", "ui.bootstrap.bindHtml"]).factory("typeaheadParser", ["$parse", function($parse) {
//         var TYPEAHEAD_REGEXP = /^\s*([\s\S]+?)(?:\s+as\s+([\s\S]+?))?\s+for\s+(?:([\$\w][\$\w\d]*))\s+in\s+([\s\S]+?)$/;
//         return {
//             parse: function(input) {
//                 var match = input.match(TYPEAHEAD_REGEXP);
//                 if (!match) throw new Error('Expected typeahead specification in form of "_modelValue_ (as _label_)? for _item_ in _collection_" but got "' + input + '".');
//                 return {
//                     itemName: match[3],
//                     source: $parse(match[4]),
//                     viewMapper: $parse(match[2] || match[1]),
//                     modelMapper: $parse(match[1])
//                 }
//             }
//         }
//     }]).directive("typeahead", ["$compile", "$parse", "$q", "$timeout", "$document", "$position", "typeaheadParser", function($compile, $parse, $q, $timeout, $document, $position, typeaheadParser) {
//         var HOT_KEYS = [9, 13, 27, 38, 40];
//         return {
//             require: "ngModel",
//             link: function(originalScope, element, attrs, modelCtrl) {
//                 var hasFocus, minSearch = originalScope.$eval(attrs.typeaheadMinLength) || 1,
//                     waitTime = originalScope.$eval(attrs.typeaheadWaitMs) || 0,
//                     isEditable = originalScope.$eval(attrs.typeaheadEditable) !== !1,
//                     isLoadingSetter = $parse(attrs.typeaheadLoading).assign || angular.noop,
//                     onSelectCallback = $parse(attrs.typeaheadOnSelect),
//                     inputFormatter = attrs.typeaheadInputFormatter ? $parse(attrs.typeaheadInputFormatter) : void 0,
//                     appendToBody = !!attrs.typeaheadAppendToBody && originalScope.$eval(attrs.typeaheadAppendToBody),
//                     $setModelValue = $parse(attrs.ngModel).assign,
//                     parserResult = typeaheadParser.parse(attrs.typeahead),
//                     scope = originalScope.$new();
//                 originalScope.$on("$destroy", function() {
//                     scope.$destroy()
//                 });
//                 var popupId = "typeahead-" + scope.$id + "-" + Math.floor(1e4 * Math.random());
//                 element.attr({
//                     "aria-autocomplete": "list",
//                     "aria-expanded": !1,
//                     "aria-owns": popupId
//                 });
//                 var popUpEl = angular.element("<div typeahead-popup></div>");
//                 popUpEl.attr({
//                     id: popupId,
//                     matches: "matches",
//                     active: "activeIdx",
//                     select: "select(activeIdx)",
//                     query: "query",
//                     position: "position"
//                 }), angular.isDefined(attrs.typeaheadTemplateUrl) && popUpEl.attr("template-url", attrs.typeaheadTemplateUrl);
//                 var resetMatches = function() {
//                         scope.matches = [], scope.activeIdx = -1, element.attr("aria-expanded", !1)
//                     },
//                     getMatchId = function(index) {
//                         return popupId + "-option-" + index
//                     };
//                 scope.$watch("activeIdx", function(index) {
//                     index < 0 ? element.removeAttr("aria-activedescendant") : element.attr("aria-activedescendant", getMatchId(index))
//                 });
//                 var getMatchesAsync = function(inputValue) {
//                     var locals = {
//                         $viewValue: inputValue
//                     };
//                     isLoadingSetter(originalScope, !0), $q.when(parserResult.source(originalScope, locals)).then(function(matches) {
//                         var onCurrentRequest = inputValue === modelCtrl.$viewValue;
//                         if (onCurrentRequest && hasFocus)
//                             if (matches.length > 0) {
//                                 scope.activeIdx = 0, scope.matches.length = 0;
//                                 for (var i = 0; i < matches.length; i++) locals[parserResult.itemName] = matches[i], scope.matches.push({
//                                     id: getMatchId(i),
//                                     label: parserResult.viewMapper(scope, locals),
//                                     model: matches[i]
//                                 });
//                                 scope.query = inputValue, scope.position = appendToBody ? $position.offset(element) : $position.position(element), scope.position.top = scope.position.top + element.prop("offsetHeight"), element.attr("aria-expanded", !0)
//                             } else resetMatches();
//                         onCurrentRequest && isLoadingSetter(originalScope, !1)
//                     }, function() {
//                         resetMatches(), isLoadingSetter(originalScope, !1)
//                     })
//                 };
//                 resetMatches(), scope.query = void 0;
//                 var timeoutPromise, scheduleSearchWithTimeout = function(inputValue) {
//                         timeoutPromise = $timeout(function() {
//                             getMatchesAsync(inputValue)
//                         }, waitTime)
//                     },
//                     cancelPreviousTimeout = function() {
//                         timeoutPromise && $timeout.cancel(timeoutPromise)
//                     };
//                 modelCtrl.$parsers.unshift(function(inputValue) {
//                     return hasFocus = !0, inputValue && inputValue.length >= minSearch ? waitTime > 0 ? (cancelPreviousTimeout(), scheduleSearchWithTimeout(inputValue)) : getMatchesAsync(inputValue) : (isLoadingSetter(originalScope, !1), cancelPreviousTimeout(), resetMatches()), isEditable ? inputValue : inputValue ? void modelCtrl.$setValidity("editable", !1) : (modelCtrl.$setValidity("editable", !0), inputValue)
//                 }), modelCtrl.$formatters.push(function(modelValue) {
//                     var candidateViewValue, emptyViewValue, locals = {};
//                     return inputFormatter ? (locals.$model = modelValue, inputFormatter(originalScope, locals)) : (locals[parserResult.itemName] = modelValue, candidateViewValue = parserResult.viewMapper(originalScope, locals), locals[parserResult.itemName] = void 0, emptyViewValue = parserResult.viewMapper(originalScope, locals), candidateViewValue !== emptyViewValue ? candidateViewValue : modelValue)
//                 }), scope.select = function(activeIdx) {
//                     var model, item, locals = {};
//                     locals[parserResult.itemName] = item = scope.matches[activeIdx].model, model = parserResult.modelMapper(originalScope, locals), $setModelValue(originalScope, model), modelCtrl.$setValidity("editable", !0), onSelectCallback(originalScope, {
//                         $item: item,
//                         $model: model,
//                         $label: parserResult.viewMapper(originalScope, locals)
//                     }), resetMatches(), $timeout(function() {
//                         element[0].focus()
//                     }, 0, !1)
//                 }, element.bind("keydown", function(evt) {
//                     0 !== scope.matches.length && HOT_KEYS.indexOf(evt.which) !== -1 && (evt.preventDefault(), 40 === evt.which ? (scope.activeIdx = (scope.activeIdx + 1) % scope.matches.length, scope.$digest()) : 38 === evt.which ? (scope.activeIdx = (scope.activeIdx ? scope.activeIdx : scope.matches.length) - 1, scope.$digest()) : 13 === evt.which || 9 === evt.which ? scope.$apply(function() {
//                         scope.select(scope.activeIdx)
//                     }) : 27 === evt.which && (evt.stopPropagation(), resetMatches(), scope.$digest()))
//                 }), element.bind("blur", function(evt) {
//                     hasFocus = !1
//                 });
//                 var dismissClickHandler = function(evt) {
//                     element[0] !== evt.target && (resetMatches(), scope.$digest())
//                 };
//                 $document.bind("click", dismissClickHandler), originalScope.$on("$destroy", function() {
//                     $document.unbind("click", dismissClickHandler)
//                 });
//                 var $popup = $compile(popUpEl)(scope);
//                 appendToBody ? $document.find("body").append($popup) : element.after($popup)
//             }
//         }
//     }]).directive("typeaheadPopup", function() {
//         return {
//             restrict: "EA",
//             scope: {
//                 matches: "=",
//                 query: "=",
//                 active: "=",
//                 position: "=",
//                 select: "&"
//             },
//             replace: !0,
//             templateUrl: "template/typeahead/typeahead-popup.html",
//             link: function(scope, element, attrs) {
//                 scope.templateUrl = attrs.templateUrl, scope.isOpen = function() {
//                     return scope.matches.length > 0
//                 }, scope.isActive = function(matchIdx) {
//                     return scope.active == matchIdx
//                 }, scope.selectActive = function(matchIdx) {
//                     scope.active = matchIdx
//                 }, scope.selectMatch = function(activeIdx) {
//                     scope.select({
//                         activeIdx: activeIdx
//                     })
//                 }
//             }
//         }
//     }).directive("typeaheadMatch", ["$http", "$templateCache", "$compile", "$parse", function($http, $templateCache, $compile, $parse) {
//         return {
//             restrict: "EA",
//             scope: {
//                 index: "=",
//                 match: "=",
//                 query: "="
//             },
//             link: function(scope, element, attrs) {
//                 var tplUrl = $parse(attrs.templateUrl)(scope.$parent) || "template/typeahead/typeahead-match.html";
//                 $http.get(tplUrl, {
//                     cache: $templateCache
//                 }).success(function(tplContent) {
//                     element.replaceWith($compile(tplContent.trim())(scope))
//                 })
//             }
//         }
//     }]).filter("typeaheadHighlight", function() {
//         function escapeRegexp(queryToEscape) {
//             return queryToEscape.replace(/([.?*+^$[\]\\(){}|-])/g, "\\$1")
//         }
//         return function(matchItem, query) {
//             return query ? ("" + matchItem).replace(new RegExp(escapeRegexp(query), "gi"), "<strong>$&</strong>") : matchItem
//         }
//     }), angular.module("template/accordion/accordion-group.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/accordion/accordion-group.html", '<div class="panel panel-default">\n  <div class="panel-heading">\n    <h4 class="panel-title">\n      <a class="accordion-toggle" ng-click="toggleOpen()" accordion-transclude="heading"><span ng-class="{\'text-muted\': isDisabled}">{{heading}}</span></a>\n    </h4>\n  </div>\n  <div class="panel-collapse" collapse="!isOpen">\n\t  <div class="panel-body" ng-transclude></div>\n  </div>\n</div>')
//     }]), angular.module("template/accordion/accordion.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/accordion/accordion.html", '<div class="panel-group" ng-transclude></div>')
//     }]), angular.module("template/alert/alert.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/alert/alert.html", '<div class="alert" ng-class="[\'alert-\' + (type || \'warning\'), closeable ? \'alert-dismissable\' : null]" role="alert">\n    <button ng-show="closeable" type="button" class="close" ng-click="close()">\n        <span aria-hidden="true">&times;</span>\n        <span class="sr-only">Close</span>\n    </button>\n    <div ng-transclude></div>\n</div>\n')
//     }]), angular.module("template/carousel/carousel.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/carousel/carousel.html", '<div ng-mouseenter="pause()" ng-mouseleave="play()" class="carousel" ng-swipe-right="prev()" ng-swipe-left="next()">\n    <ol class="carousel-indicators" ng-show="slides.length > 1">\n        <li ng-repeat="slide in slides track by $index" ng-class="{active: isActive(slide)}" ng-click="select(slide)"></li>\n    </ol>\n    <div class="carousel-inner" ng-transclude></div>\n    <a class="left carousel-control" ng-click="prev()" ng-show="slides.length > 1"><span class="glyphicon glyphicon-chevron-left"></span></a>\n    <a class="right carousel-control" ng-click="next()" ng-show="slides.length > 1"><span class="glyphicon glyphicon-chevron-right"></span></a>\n</div>\n')
//     }]), angular.module("template/carousel/slide.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/carousel/slide.html", "<div ng-class=\"{\n    'active': leaving || (active && !entering),\n    'prev': (next || active) && direction=='prev',\n    'next': (next || active) && direction=='next',\n    'right': direction=='prev',\n    'left': direction=='next'\n  }\" class=\"item text-center\" ng-transclude></div>\n")
//     }]), angular.module("template/datepicker/datepicker.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/datepicker/datepicker.html", '<div ng-switch="datepickerMode" role="application" ng-keydown="keydown($event)">\n  <daypicker ng-switch-when="day" tabindex="0"></daypicker>\n  <monthpicker ng-switch-when="month" tabindex="0"></monthpicker>\n  <yearpicker ng-switch-when="year" tabindex="0"></yearpicker>\n</div>')
//     }]), angular.module("template/datepicker/day.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/datepicker/day.html", '<table role="grid" aria-labelledby="{{uniqueId}}-title" aria-activedescendant="{{activeDateId}}">\n  <thead>\n    <tr>\n      <th><button type="button" class="btn btn-default btn-sm pull-left" ng-click="move(-1)" tabindex="-1"><i class="glyphicon glyphicon-chevron-left"></i></button></th>\n      <th colspan="{{5 + showWeeks}}"><button id="{{uniqueId}}-title" role="heading" aria-live="assertive" aria-atomic="true" type="button" class="btn btn-default btn-sm" ng-click="toggleMode()" tabindex="-1" style="width:100%;"><strong>{{title}}</strong></button></th>\n      <th><button type="button" class="btn btn-default btn-sm pull-right" ng-click="move(1)" tabindex="-1"><i class="glyphicon glyphicon-chevron-right"></i></button></th>\n    </tr>\n    <tr>\n      <th ng-show="showWeeks" class="text-center"></th>\n      <th ng-repeat="label in labels track by $index" class="text-center"><small aria-label="{{label.full}}">{{label.abbr}}</small></th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr ng-repeat="row in rows track by $index">\n      <td ng-show="showWeeks" class="text-center h6"><em>{{ weekNumbers[$index] }}</em></td>\n      <td ng-repeat="dt in row track by dt.date" class="text-center" role="gridcell" id="{{dt.uid}}" aria-disabled="{{!!dt.disabled}}">\n        <button type="button" style="width:100%;" class="btn btn-default btn-sm" ng-class="{\'btn-info\': dt.selected, active: isActive(dt)}" ng-click="select(dt.date)" ng-disabled="dt.disabled" tabindex="-1"><span ng-class="{\'text-muted\': dt.secondary, \'text-info\': dt.current}">{{dt.label}}</span></button>\n      </td>\n    </tr>\n  </tbody>\n</table>\n')
//     }]), angular.module("template/datepicker/month.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/datepicker/month.html", '<table role="grid" aria-labelledby="{{uniqueId}}-title" aria-activedescendant="{{activeDateId}}">\n  <thead>\n    <tr>\n      <th><button type="button" class="btn btn-default btn-sm pull-left" ng-click="move(-1)" tabindex="-1"><i class="glyphicon glyphicon-chevron-left"></i></button></th>\n      <th><button id="{{uniqueId}}-title" role="heading" aria-live="assertive" aria-atomic="true" type="button" class="btn btn-default btn-sm" ng-click="toggleMode()" tabindex="-1" style="width:100%;"><strong>{{title}}</strong></button></th>\n      <th><button type="button" class="btn btn-default btn-sm pull-right" ng-click="move(1)" tabindex="-1"><i class="glyphicon glyphicon-chevron-right"></i></button></th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr ng-repeat="row in rows track by $index">\n      <td ng-repeat="dt in row track by dt.date" class="text-center" role="gridcell" id="{{dt.uid}}" aria-disabled="{{!!dt.disabled}}">\n        <button type="button" style="width:100%;" class="btn btn-default" ng-class="{\'btn-info\': dt.selected, active: isActive(dt)}" ng-click="select(dt.date)" ng-disabled="dt.disabled" tabindex="-1"><span ng-class="{\'text-info\': dt.current}">{{dt.label}}</span></button>\n      </td>\n    </tr>\n  </tbody>\n</table>\n')
//     }]), angular.module("template/datepicker/popup.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/datepicker/popup.html", '<ul class="dropdown-menu" ng-style="{display: (isOpen && \'block\') || \'none\', top: position.top+\'px\', left: position.left+\'px\'}" ng-keydown="keydown($event)">\n\t<li ng-transclude></li>\n\t<li ng-if="showButtonBar" style="padding:10px 9px 2px">\n\t\t<span class="btn-group">\n\t\t\t<button type="button" class="btn btn-sm btn-info" ng-click="select(\'today\')">{{ getText(\'current\') }}</button>\n\t\t\t<button type="button" class="btn btn-sm btn-danger" ng-click="select(null)">{{ getText(\'clear\') }}</button>\n\t\t</span>\n\t\t<button type="button" class="btn btn-sm btn-success pull-right" ng-click="close()">{{ getText(\'close\') }}</button>\n\t</li>\n</ul>\n')
//     }]), angular.module("template/datepicker/year.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/datepicker/year.html", '<table role="grid" aria-labelledby="{{uniqueId}}-title" aria-activedescendant="{{activeDateId}}">\n  <thead>\n    <tr>\n      <th><button type="button" class="btn btn-default btn-sm pull-left" ng-click="move(-1)" tabindex="-1"><i class="glyphicon glyphicon-chevron-left"></i></button></th>\n      <th colspan="3"><button id="{{uniqueId}}-title" role="heading" aria-live="assertive" aria-atomic="true" type="button" class="btn btn-default btn-sm" ng-click="toggleMode()" tabindex="-1" style="width:100%;"><strong>{{title}}</strong></button></th>\n      <th><button type="button" class="btn btn-default btn-sm pull-right" ng-click="move(1)" tabindex="-1"><i class="glyphicon glyphicon-chevron-right"></i></button></th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr ng-repeat="row in rows track by $index">\n      <td ng-repeat="dt in row track by dt.date" class="text-center" role="gridcell" id="{{dt.uid}}" aria-disabled="{{!!dt.disabled}}">\n        <button type="button" style="width:100%;" class="btn btn-default" ng-class="{\'btn-info\': dt.selected, active: isActive(dt)}" ng-click="select(dt.date)" ng-disabled="dt.disabled" tabindex="-1"><span ng-class="{\'text-info\': dt.current}">{{dt.label}}</span></button>\n      </td>\n    </tr>\n  </tbody>\n</table>\n')
//     }]), angular.module("template/modal/backdrop.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/modal/backdrop.html", '<div class="modal-backdrop fade {{ backdropClass }}"\n     ng-class="{in: animate}"\n     ng-style="{\'z-index\': 1040 + (index && 1 || 0) + index*10}"\n></div>\n')
//     }]), angular.module("template/modal/window.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/modal/window.html", '<div tabindex="-1" role="dialog" class="modal fade" ng-class="{in: animate}" ng-style="{\'z-index\': 1050 + index*10, display: \'block\'}" ng-click="close($event)">\n    <div class="modal-dialog" ng-class="{\'modal-sm\': size == \'sm\', \'modal-lg\': size == \'lg\'}"><div class="modal-content" modal-transclude></div></div>\n</div>')
//     }]), angular.module("template/pagination/pager.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/pagination/pager.html", '<ul class="pager">\n  <li ng-class="{disabled: noPrevious(), previous: align}"><a href ng-click="selectPage(page - 1)">{{getText(\'previous\')}}</a></li>\n  <li ng-class="{disabled: noNext(), next: align}"><a href ng-click="selectPage(page + 1)">{{getText(\'next\')}}</a></li>\n</ul>')
//     }]), angular.module("template/pagination/pagination.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/pagination/pagination.html", '<ul class="pagination">\n  <li ng-if="boundaryLinks" ng-class="{disabled: noPrevious()}"><a href ng-click="selectPage(1)">{{getText(\'first\')}}</a></li>\n  <li ng-if="directionLinks" ng-class="{disabled: noPrevious()}"><a href ng-click="selectPage(page - 1)">{{getText(\'previous\')}}</a></li>\n  <li ng-repeat="page in pages track by $index" ng-class="{active: page.active}"><a href ng-click="selectPage(page.number)">{{page.text}}</a></li>\n  <li ng-if="directionLinks" ng-class="{disabled: noNext()}"><a href ng-click="selectPage(page + 1)">{{getText(\'next\')}}</a></li>\n  <li ng-if="boundaryLinks" ng-class="{disabled: noNext()}"><a href ng-click="selectPage(totalPages)">{{getText(\'last\')}}</a></li>\n</ul>')
//     }]), angular.module("template/tooltip/tooltip-html-unsafe-popup.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/tooltip/tooltip-html-unsafe-popup.html", '<div class="tooltip {{placement}}" ng-class="{ in: isOpen(), fade: animation() }">\n  <div class="tooltip-arrow"></div>\n  <div class="tooltip-inner" bind-html-unsafe="content"></div>\n</div>\n')
//     }]), angular.module("template/tooltip/tooltip-popup.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/tooltip/tooltip-popup.html", '<div class="tooltip {{placement}}" ng-class="{ in: isOpen(), fade: animation() }">\n  <div class="tooltip-arrow"></div>\n  <div class="tooltip-inner" ng-bind="content"></div>\n</div>\n')
//     }]), angular.module("template/popover/popover.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/popover/popover.html", '<div class="popover {{placement}}" ng-class="{ in: isOpen(), fade: animation() }">\n  <div class="arrow"></div>\n\n  <div class="popover-inner">\n      <h3 class="popover-title" ng-bind="title" ng-show="title"></h3>\n      <div class="popover-content" ng-bind="content"></div>\n  </div>\n</div>\n')
//     }]), angular.module("template/progressbar/bar.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/progressbar/bar.html", '<div class="progress-bar" ng-class="type && \'progress-bar-\' + type" role="progressbar" aria-valuenow="{{value}}" aria-valuemin="0" aria-valuemax="{{max}}" ng-style="{width: percent + \'%\'}" aria-valuetext="{{percent | number:0}}%" ng-transclude></div>');
//     }]), angular.module("template/progressbar/progress.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/progressbar/progress.html", '<div class="progress" ng-transclude></div>')
//     }]), angular.module("template/progressbar/progressbar.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/progressbar/progressbar.html", '<div class="progress">\n  <div class="progress-bar" ng-class="type && \'progress-bar-\' + type" role="progressbar" aria-valuenow="{{value}}" aria-valuemin="0" aria-valuemax="{{max}}" ng-style="{width: percent + \'%\'}" aria-valuetext="{{percent | number:0}}%" ng-transclude></div>\n</div>')
//     }]), angular.module("template/rating/rating.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/rating/rating.html", '<span ng-mouseleave="reset()" ng-keydown="onKeydown($event)" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="{{range.length}}" aria-valuenow="{{value}}">\n    <i ng-repeat="r in range track by $index" ng-mouseenter="enter($index + 1)" ng-click="rate($index + 1)" class="glyphicon" ng-class="$index < value && (r.stateOn || \'glyphicon-star\') || (r.stateOff || \'glyphicon-star-empty\')">\n        <span class="sr-only">({{ $index < value ? \'*\' : \' \' }})</span>\n    </i>\n</span>')
//     }]), angular.module("template/tabs/tab.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/tabs/tab.html", '<li ng-class="{active: active, disabled: disabled}">\n  <a ng-click="select()" tab-heading-transclude>{{heading}}</a>\n</li>\n')
//     }]), angular.module("template/tabs/tabset.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/tabs/tabset.html", '<div>\n  <ul class="nav nav-{{type || \'tabs\'}}" ng-class="{\'nav-stacked\': vertical, \'nav-justified\': justified}" ng-transclude></ul>\n  <div class="tab-content">\n    <div class="tab-pane" \n         ng-repeat="tab in tabs" \n         ng-class="{active: tab.active}"\n         tab-content-transclude="tab">\n    </div>\n  </div>\n</div>\n')
//     }]), angular.module("template/timepicker/timepicker.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/timepicker/timepicker.html", '<table>\n\t<tbody>\n\t\t<tr class="text-center">\n\t\t\t<td><a ng-click="incrementHours()" class="btn btn-link"><span class="glyphicon glyphicon-chevron-up"></span></a></td>\n\t\t\t<td>&nbsp;</td>\n\t\t\t<td><a ng-click="incrementMinutes()" class="btn btn-link"><span class="glyphicon glyphicon-chevron-up"></span></a></td>\n\t\t\t<td ng-show="showMeridian"></td>\n\t\t</tr>\n\t\t<tr>\n\t\t\t<td style="width:50px;" class="form-group" ng-class="{\'has-error\': invalidHours}">\n\t\t\t\t<input type="text" ng-model="hours" ng-change="updateHours()" class="form-control text-center" ng-mousewheel="incrementHours()" ng-readonly="readonlyInput" maxlength="2">\n\t\t\t</td>\n\t\t\t<td>:</td>\n\t\t\t<td style="width:50px;" class="form-group" ng-class="{\'has-error\': invalidMinutes}">\n\t\t\t\t<input type="text" ng-model="minutes" ng-change="updateMinutes()" class="form-control text-center" ng-readonly="readonlyInput" maxlength="2">\n\t\t\t</td>\n\t\t\t<td ng-show="showMeridian"><button type="button" class="btn btn-default text-center" ng-click="toggleMeridian()">{{meridian}}</button></td>\n\t\t</tr>\n\t\t<tr class="text-center">\n\t\t\t<td><a ng-click="decrementHours()" class="btn btn-link"><span class="glyphicon glyphicon-chevron-down"></span></a></td>\n\t\t\t<td>&nbsp;</td>\n\t\t\t<td><a ng-click="decrementMinutes()" class="btn btn-link"><span class="glyphicon glyphicon-chevron-down"></span></a></td>\n\t\t\t<td ng-show="showMeridian"></td>\n\t\t</tr>\n\t</tbody>\n</table>\n')
//     }]), angular.module("template/typeahead/typeahead-match.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/typeahead/typeahead-match.html", '<a tabindex="-1" bind-html-unsafe="match.label | typeaheadHighlight:query"></a>')
//     }]), angular.module("template/typeahead/typeahead-popup.html", []).run(["$templateCache", function($templateCache) {
//         $templateCache.put("template/typeahead/typeahead-popup.html", '<ul class="dropdown-menu" ng-show="isOpen()" ng-style="{top: position.top+\'px\', left: position.left+\'px\'}" style="display: block;" role="listbox" aria-hidden="{{!isOpen()}}">\n    <li ng-repeat="match in matches track by $index" ng-class="{active: isActive($index) }" ng-mouseenter="selectActive($index)" ng-click="selectMatch($index)" role="option" id="{{match.id}}">\n        <div typeahead-match index="$index" match="match" query="query" template-url="templateUrl"></div>\n    </li>\n</ul>\n')
//     }]),
//     function(window, angular, undefined) {
//         "use strict";

//         function isStringNumber(num) {
//             return /^-?\d+\.?\d*$/.test(num.replace(/["']/g, ""))
//         }
//         var isDefined = angular.isDefined,
//             isUndefined = angular.isUndefined,
//             isNumber = angular.isNumber,
//             isObject = angular.isObject,
//             isArray = angular.isArray,
//             extend = angular.extend,
//             toJson = angular.toJson,
//             fromJson = angular.fromJson,
//             angularLocalStorage = angular.module("LocalStorageModule", []);
//         angularLocalStorage.provider("localStorageService", function() {
//             this.prefix = "ls", this.storageType = "localStorage", this.cookie = {
//                 expiry: 30,
//                 path: "/"
//             }, this.notify = {
//                 setItem: !0,
//                 removeItem: !1
//             }, this.setPrefix = function(prefix) {
//                 return this.prefix = prefix, this
//             }, this.setStorageType = function(storageType) {
//                 return this.storageType = storageType, this
//             }, this.setStorageCookie = function(exp, path) {
//                 return this.cookie = {
//                     expiry: exp,
//                     path: path
//                 }, this
//             }, this.setStorageCookieDomain = function(domain) {
//                 return this.cookie.domain = domain, this
//             }, this.setNotify = function(itemSet, itemRemove) {
//                 return this.notify = {
//                     setItem: itemSet,
//                     removeItem: itemRemove
//                 }, this
//             }, this.$get = ["$rootScope", "$window", "$document", "$parse", function($rootScope, $window, $document, $parse) {
//                 var webStorage, self = this,
//                     prefix = self.prefix,
//                     cookie = self.cookie,
//                     notify = self.notify,
//                     storageType = self.storageType;
//                 $document ? $document[0] && ($document = $document[0]) : $document = document, "." !== prefix.substr(-1) && (prefix = prefix ? prefix + "." : "");
//                 var deriveQualifiedKey = function(key) {
//                         return prefix + key
//                     },
//                     browserSupportsLocalStorage = function() {
//                         try {
//                             var supported = storageType in $window && null !== $window[storageType],
//                                 key = deriveQualifiedKey("__" + Math.round(1e7 * Math.random()));
//                             return supported && (webStorage = $window[storageType], webStorage.setItem(key, ""), webStorage.removeItem(key)), supported
//                         } catch (e) {
//                             return storageType = "cookie", $rootScope.$broadcast("LocalStorageModule.notification.error", e.message), !1
//                         }
//                     }(),
//                     addToLocalStorage = function(key, value) {
//                         if (isUndefined(value) ? value = null : (isObject(value) || isArray(value) || isNumber(+value || value)) && (value = toJson(value)), !browserSupportsLocalStorage || "cookie" === self.storageType) return browserSupportsLocalStorage || $rootScope.$broadcast("LocalStorageModule.notification.warning", "LOCAL_STORAGE_NOT_SUPPORTED"), notify.setItem && $rootScope.$broadcast("LocalStorageModule.notification.setitem", {
//                             key: key,
//                             newvalue: value,
//                             storageType: "cookie"
//                         }), addToCookies(key, value);
//                         try {
//                             (isObject(value) || isArray(value)) && (value = toJson(value)), webStorage && webStorage.setItem(deriveQualifiedKey(key), value), notify.setItem && $rootScope.$broadcast("LocalStorageModule.notification.setitem", {
//                                 key: key,
//                                 newvalue: value,
//                                 storageType: self.storageType
//                             })
//                         } catch (e) {
//                             return $rootScope.$broadcast("LocalStorageModule.notification.error", e.message), addToCookies(key, value)
//                         }
//                         return !0
//                     },
//                     getFromLocalStorage = function(key) {
//                         if (!browserSupportsLocalStorage || "cookie" === self.storageType) return browserSupportsLocalStorage || $rootScope.$broadcast("LocalStorageModule.notification.warning", "LOCAL_STORAGE_NOT_SUPPORTED"), getFromCookies(key);
//                         var item = webStorage ? webStorage.getItem(deriveQualifiedKey(key)) : null;
//                         return item && "null" !== item ? "{" === item.charAt(0) || "[" === item.charAt(0) || isStringNumber(item) ? fromJson(item) : item : null
//                     },
//                     removeFromLocalStorage = function(key) {
//                         if (!browserSupportsLocalStorage || "cookie" === self.storageType) return browserSupportsLocalStorage || $rootScope.$broadcast("LocalStorageModule.notification.warning", "LOCAL_STORAGE_NOT_SUPPORTED"), notify.removeItem && $rootScope.$broadcast("LocalStorageModule.notification.removeitem", {
//                             key: key,
//                             storageType: "cookie"
//                         }), removeFromCookies(key);
//                         try {
//                             webStorage.removeItem(deriveQualifiedKey(key)), notify.removeItem && $rootScope.$broadcast("LocalStorageModule.notification.removeitem", {
//                                 key: key,
//                                 storageType: self.storageType
//                             })
//                         } catch (e) {
//                             return $rootScope.$broadcast("LocalStorageModule.notification.error", e.message), removeFromCookies(key)
//                         }
//                         return !0
//                     },
//                     getKeysForLocalStorage = function() {
//                         if (!browserSupportsLocalStorage) return $rootScope.$broadcast("LocalStorageModule.notification.warning", "LOCAL_STORAGE_NOT_SUPPORTED"), !1;
//                         var prefixLength = prefix.length,
//                             keys = [];
//                         for (var key in webStorage)
//                             if (key.substr(0, prefixLength) === prefix) try {
//                                 keys.push(key.substr(prefixLength))
//                             } catch (e) {
//                                 return $rootScope.$broadcast("LocalStorageModule.notification.error", e.Description), []
//                             }
//                             return keys
//                     },
//                     clearAllFromLocalStorage = function(regularExpression) {
//                         regularExpression = regularExpression || "";
//                         var tempPrefix = prefix.slice(0, -1),
//                             testRegex = new RegExp(tempPrefix + "." + regularExpression);
//                         if (!browserSupportsLocalStorage || "cookie" === self.storageType) return browserSupportsLocalStorage || $rootScope.$broadcast("LocalStorageModule.notification.warning", "LOCAL_STORAGE_NOT_SUPPORTED"), clearAllFromCookies();
//                         var prefixLength = prefix.length;
//                         for (var key in webStorage)
//                             if (testRegex.test(key)) try {
//                                 removeFromLocalStorage(key.substr(prefixLength))
//                             } catch (e) {
//                                 return $rootScope.$broadcast("LocalStorageModule.notification.error", e.message), clearAllFromCookies()
//                             }
//                             return !0
//                     },
//                     browserSupportsCookies = function() {
//                         try {
//                             return $window.navigator.cookieEnabled || "cookie" in $document && ($document.cookie.length > 0 || ($document.cookie = "test").indexOf.call($document.cookie, "test") > -1)
//                         } catch (e) {
//                             return $rootScope.$broadcast("LocalStorageModule.notification.error", e.message), !1
//                         }
//                     }(),
//                     addToCookies = function(key, value) {
//                         if (isUndefined(value)) return !1;
//                         if ((isArray(value) || isObject(value)) && (value = toJson(value)), !browserSupportsCookies) return $rootScope.$broadcast("LocalStorageModule.notification.error", "COOKIES_NOT_SUPPORTED"), !1;
//                         try {
//                             var expiry = "",
//                                 expiryDate = new Date,
//                                 cookieDomain = "";
//                             if (null === value ? (expiryDate.setTime(expiryDate.getTime() + -864e5), expiry = "; expires=" + expiryDate.toGMTString(), value = "") : 0 !== cookie.expiry && (expiryDate.setTime(expiryDate.getTime() + 24 * cookie.expiry * 60 * 60 * 1e3), expiry = "; expires=" + expiryDate.toGMTString()), key) {
//                                 var cookiePath = "; path=" + cookie.path;
//                                 cookie.domain && (cookieDomain = "; domain=" + cookie.domain), $document.cookie = deriveQualifiedKey(key) + "=" + encodeURIComponent(value) + expiry + cookiePath + cookieDomain
//                             }
//                         } catch (e) {
//                             return $rootScope.$broadcast("LocalStorageModule.notification.error", e.message), !1
//                         }
//                         return !0
//                     },
//                     getFromCookies = function(key) {
//                         if (!browserSupportsCookies) return $rootScope.$broadcast("LocalStorageModule.notification.error", "COOKIES_NOT_SUPPORTED"), !1;
//                         for (var cookies = $document.cookie && $document.cookie.split(";") || [], i = 0; i < cookies.length; i++) {
//                             for (var thisCookie = cookies[i];
//                                 " " === thisCookie.charAt(0);) thisCookie = thisCookie.substring(1, thisCookie.length);
//                             if (0 === thisCookie.indexOf(deriveQualifiedKey(key) + "=")) {
//                                 var storedValues = decodeURIComponent(thisCookie.substring(prefix.length + key.length + 1, thisCookie.length));
//                                 try {
//                                     var obj = JSON.parse(storedValues);
//                                     return fromJson(obj)
//                                 } catch (e) {
//                                     return storedValues
//                                 }
//                             }
//                         }
//                         return null
//                     },
//                     removeFromCookies = function(key) {
//                         addToCookies(key, null)
//                     },
//                     clearAllFromCookies = function() {
//                         for (var thisCookie = null, prefixLength = prefix.length, cookies = $document.cookie.split(";"), i = 0; i < cookies.length; i++) {
//                             for (thisCookie = cookies[i];
//                                 " " === thisCookie.charAt(0);) thisCookie = thisCookie.substring(1, thisCookie.length);
//                             var key = thisCookie.substring(prefixLength, thisCookie.indexOf("="));
//                             removeFromCookies(key)
//                         }
//                     },
//                     getStorageType = function() {
//                         return storageType
//                     },
//                     bindToScope = function(scope, key, def, lsKey) {
//                         lsKey = lsKey || key;
//                         var value = getFromLocalStorage(lsKey);
//                         return null === value && isDefined(def) ? value = def : isObject(value) && isObject(def) && (value = extend(def, value)), $parse(key).assign(scope, value), scope.$watch(key, function(newVal) {
//                             addToLocalStorage(lsKey, newVal)
//                         }, isObject(scope[key]))
//                     },
//                     lengthOfLocalStorage = function() {
//                         for (var count = 0, storage = $window[storageType], i = 0; i < storage.length; i++) 0 === storage.key(i).indexOf(prefix) && count++;
//                         return count
//                     };
//                 return {
//                     isSupported: browserSupportsLocalStorage,
//                     getStorageType: getStorageType,
//                     set: addToLocalStorage,
//                     add: addToLocalStorage,
//                     get: getFromLocalStorage,
//                     keys: getKeysForLocalStorage,
//                     remove: removeFromLocalStorage,
//                     clearAll: clearAllFromLocalStorage,
//                     bind: bindToScope,
//                     deriveKey: deriveQualifiedKey,
//                     length: lengthOfLocalStorage,
//                     cookie: {
//                         isSupported: browserSupportsCookies,
//                         set: addToCookies,
//                         add: addToCookies,
//                         get: getFromCookies,
//                         remove: removeFromCookies,
//                         clearAll: clearAllFromCookies
//                     }
//                 }
//             }]
//         })
//     }(window, window.angular),
//     function(window, angular, undefined) {
//         "use strict";

//         function $RouteProvider() {
//             function inherit(parent, extra) {
//                 return angular.extend(Object.create(parent), extra)
//             }

//             function pathRegExp(path, opts) {
//                 var insensitive = opts.caseInsensitiveMatch,
//                     ret = {
//                         originalPath: path,
//                         regexp: path
//                     },
//                     keys = ret.keys = [];
//                 return path = path.replace(/([().])/g, "\\$1").replace(/(\/)?:(\w+)([\?\*])?/g, function(_, slash, key, option) {
//                     var optional = "?" === option ? option : null,
//                         star = "*" === option ? option : null;
//                     return keys.push({
//                         name: key,
//                         optional: !!optional
//                     }), slash = slash || "", "" + (optional ? "" : slash) + "(?:" + (optional ? slash : "") + (star && "(.+?)" || "([^/]+)") + (optional || "") + ")" + (optional || "")
//                 }).replace(/([\/$\*])/g, "\\$1"), ret.regexp = new RegExp("^" + path + "$", insensitive ? "i" : ""), ret
//             }
//             var routes = {};
//             this.when = function(path, route) {
//                 var routeCopy = angular.copy(route);
//                 if (angular.isUndefined(routeCopy.reloadOnSearch) && (routeCopy.reloadOnSearch = !0), angular.isUndefined(routeCopy.caseInsensitiveMatch) && (routeCopy.caseInsensitiveMatch = this.caseInsensitiveMatch), routes[path] = angular.extend(routeCopy, path && pathRegExp(path, routeCopy)), path) {
//                     var redirectPath = "/" == path[path.length - 1] ? path.substr(0, path.length - 1) : path + "/";
//                     routes[redirectPath] = angular.extend({
//                         redirectTo: path
//                     }, pathRegExp(redirectPath, routeCopy))
//                 }
//                 return this
//             }, this.caseInsensitiveMatch = !1, this.otherwise = function(params) {
//                 return "string" == typeof params && (params = {
//                     redirectTo: params
//                 }), this.when(null, params), this
//             }, this.$get = ["$rootScope", "$location", "$routeParams", "$q", "$injector", "$templateRequest", "$sce", function($rootScope, $location, $routeParams, $q, $injector, $templateRequest, $sce) {
//                 function switchRouteMatcher(on, route) {
//                     var keys = route.keys,
//                         params = {};
//                     if (!route.regexp) return null;
//                     var m = route.regexp.exec(on);
//                     if (!m) return null;
//                     for (var i = 1, len = m.length; i < len; ++i) {
//                         var key = keys[i - 1],
//                             val = m[i];
//                         key && val && (params[key.name] = val)
//                     }
//                     return params
//                 }

//                 function prepareRoute($locationEvent) {
//                     var lastRoute = $route.current;
//                     preparedRoute = parseRoute(), preparedRouteIsUpdateOnly = preparedRoute && lastRoute && preparedRoute.$$route === lastRoute.$$route && angular.equals(preparedRoute.pathParams, lastRoute.pathParams) && !preparedRoute.reloadOnSearch && !forceReload, preparedRouteIsUpdateOnly || !lastRoute && !preparedRoute || $rootScope.$broadcast("$routeChangeStart", preparedRoute, lastRoute).defaultPrevented && $locationEvent && $locationEvent.preventDefault()
//                 }

//                 function commitRoute() {
//                     var lastRoute = $route.current,
//                         nextRoute = preparedRoute;
//                     preparedRouteIsUpdateOnly ? (lastRoute.params = nextRoute.params, angular.copy(lastRoute.params, $routeParams), $rootScope.$broadcast("$routeUpdate", lastRoute)) : (nextRoute || lastRoute) && (forceReload = !1, $route.current = nextRoute, nextRoute && nextRoute.redirectTo && (angular.isString(nextRoute.redirectTo) ? $location.path(interpolate(nextRoute.redirectTo, nextRoute.params)).search(nextRoute.params).replace() : $location.url(nextRoute.redirectTo(nextRoute.pathParams, $location.path(), $location.search())).replace()), $q.when(nextRoute).then(function() {
//                         if (nextRoute) {
//                             var template, templateUrl, locals = angular.extend({}, nextRoute.resolve);
//                             return angular.forEach(locals, function(value, key) {
//                                 locals[key] = angular.isString(value) ? $injector.get(value) : $injector.invoke(value, null, null, key)
//                             }), angular.isDefined(template = nextRoute.template) ? angular.isFunction(template) && (template = template(nextRoute.params)) : angular.isDefined(templateUrl = nextRoute.templateUrl) && (angular.isFunction(templateUrl) && (templateUrl = templateUrl(nextRoute.params)), templateUrl = $sce.getTrustedResourceUrl(templateUrl), angular.isDefined(templateUrl) && (nextRoute.loadedTemplateUrl = templateUrl, template = $templateRequest(templateUrl))), angular.isDefined(template) && (locals.$template = template), $q.all(locals)
//                         }
//                     }).then(function(locals) {
//                         nextRoute == $route.current && (nextRoute && (nextRoute.locals = locals, angular.copy(nextRoute.params, $routeParams)), $rootScope.$broadcast("$routeChangeSuccess", nextRoute, lastRoute))
//                     }, function(error) {
//                         nextRoute == $route.current && $rootScope.$broadcast("$routeChangeError", nextRoute, lastRoute, error)
//                     }))
//                 }

//                 function parseRoute() {
//                     var params, match;
//                     return angular.forEach(routes, function(route, path) {
//                         !match && (params = switchRouteMatcher($location.path(), route)) && (match = inherit(route, {
//                             params: angular.extend({}, $location.search(), params),
//                             pathParams: params
//                         }), match.$$route = route)
//                     }), match || routes[null] && inherit(routes[null], {
//                         params: {},
//                         pathParams: {}
//                     })
//                 }

//                 function interpolate(string, params) {
//                     var result = [];
//                     return angular.forEach((string || "").split(":"), function(segment, i) {
//                         if (0 === i) result.push(segment);
//                         else {
//                             var segmentMatch = segment.match(/(\w+)(?:[?*])?(.*)/),
//                                 key = segmentMatch[1];
//                             result.push(params[key]), result.push(segmentMatch[2] || ""), delete params[key]
//                         }
//                     }), result.join("")
//                 }
//                 var preparedRoute, preparedRouteIsUpdateOnly, forceReload = !1,
//                     $route = {
//                         routes: routes,
//                         reload: function() {
//                             forceReload = !0, $rootScope.$evalAsync(function() {
//                                 prepareRoute(), commitRoute()
//                             })
//                         },
//                         updateParams: function(newParams) {
//                             if (!this.current || !this.current.$$route) throw $routeMinErr("norout", "Tried updating route when with no current route");
//                             newParams = angular.extend({}, this.current.params, newParams), $location.path(interpolate(this.current.$$route.originalPath, newParams)), $location.search(newParams)
//                         }
//                     };
//                 return $rootScope.$on("$locationChangeStart", prepareRoute), $rootScope.$on("$locationChangeSuccess", commitRoute), $route
//             }]
//         }

//         function $RouteParamsProvider() {
//             this.$get = function() {
//                 return {}
//             }
//         }

//         function ngViewFactory($route, $anchorScroll, $animate) {
//             return {
//                 restrict: "ECA",
//                 terminal: !0,
//                 priority: 400,
//                 transclude: "element",
//                 link: function(scope, $element, attr, ctrl, $transclude) {
//                     function cleanupLastView() {
//                         previousLeaveAnimation && ($animate.cancel(previousLeaveAnimation), previousLeaveAnimation = null), currentScope && (currentScope.$destroy(), currentScope = null), currentElement && (previousLeaveAnimation = $animate.leave(currentElement), previousLeaveAnimation.then(function() {
//                             previousLeaveAnimation = null
//                         }), currentElement = null)
//                     }

//                     function update() {
//                         var locals = $route.current && $route.current.locals,
//                             template = locals && locals.$template;
//                         if (angular.isDefined(template)) {
//                             var newScope = scope.$new(),
//                                 current = $route.current,
//                                 clone = $transclude(newScope, function(clone) {
//                                     $animate.enter(clone, null, currentElement || $element).then(function() {
//                                         !angular.isDefined(autoScrollExp) || autoScrollExp && !scope.$eval(autoScrollExp) || $anchorScroll()
//                                     }), cleanupLastView()
//                                 });
//                             currentElement = clone, currentScope = current.scope = newScope, currentScope.$emit("$viewContentLoaded"), currentScope.$eval(onloadExp)
//                         } else cleanupLastView()
//                     }
//                     var currentScope, currentElement, previousLeaveAnimation, autoScrollExp = attr.autoscroll,
//                         onloadExp = attr.onload || "";
//                     scope.$on("$routeChangeSuccess", update), update()
//                 }
//             }
//         }

//         function ngViewFillContentFactory($compile, $controller, $route) {
//             return {
//                 restrict: "ECA",
//                 priority: -400,
//                 link: function(scope, $element) {
//                     var current = $route.current,
//                         locals = current.locals;
//                     $element.html(locals.$template);
//                     var link = $compile($element.contents());
//                     if (current.controller) {
//                         locals.$scope = scope;
//                         var controller = $controller(current.controller, locals);
//                         current.controllerAs && (scope[current.controllerAs] = controller), $element.data("$ngControllerController", controller), $element.children().data("$ngControllerController", controller)
//                     }
//                     link(scope)
//                 }
//             }
//         }
//         var ngRouteModule = angular.module("ngRoute", ["ng"]).provider("$route", $RouteProvider),
//             $routeMinErr = angular.$$minErr("ngRoute");
//         ngRouteModule.provider("$routeParams", $RouteParamsProvider), ngRouteModule.directive("ngView", ngViewFactory), ngRouteModule.directive("ngView", ngViewFillContentFactory), ngViewFactory.$inject = ["$route", "$anchorScroll", "$animate"], ngViewFillContentFactory.$inject = ["$compile", "$controller", "$route"]
//     }(window, window.angular),
//     function(window, angular, undefined) {
//         "use strict";

//         function $SanitizeProvider() {
//             this.$get = ["$$sanitizeUri", function($$sanitizeUri) {
//                 return function(html) {
//                     var buf = [];
//                     return htmlParser(html, htmlSanitizeWriter(buf, function(uri, isImage) {
//                         return !/^unsafe/.test($$sanitizeUri(uri, isImage))
//                     })), buf.join("")
//                 }
//             }]
//         }

//         function sanitizeText(chars) {
//             var buf = [],
//                 writer = htmlSanitizeWriter(buf, angular.noop);
//             return writer.chars(chars), buf.join("")
//         }

//         function makeMap(str) {
//             var i, obj = {},
//                 items = str.split(",");
//             for (i = 0; i < items.length; i++) obj[items[i]] = !0;
//             return obj
//         }

//         function htmlParser(html, handler) {
//             function parseStartTag(tag, tagName, rest, unary) {
//                 if (tagName = angular.lowercase(tagName), blockElements[tagName])
//                     for (; stack.last() && inlineElements[stack.last()];) parseEndTag("", stack.last());
//                 optionalEndTagElements[tagName] && stack.last() == tagName && parseEndTag("", tagName), unary = voidElements[tagName] || !!unary, unary || stack.push(tagName);
//                 var attrs = {};
//                 rest.replace(ATTR_REGEXP, function(match, name, doubleQuotedValue, singleQuotedValue, unquotedValue) {
//                     var value = doubleQuotedValue || singleQuotedValue || unquotedValue || "";
//                     attrs[name] = decodeEntities(value)
//                 }), handler.start && handler.start(tagName, attrs, unary)
//             }

//             function parseEndTag(tag, tagName) {
//                 var i, pos = 0;
//                 if (tagName = angular.lowercase(tagName))
//                     for (pos = stack.length - 1; pos >= 0 && stack[pos] != tagName; pos--);
//                 if (pos >= 0) {
//                     for (i = stack.length - 1; i >= pos; i--) handler.end && handler.end(stack[i]);
//                     stack.length = pos
//                 }
//             }
//             "string" != typeof html && (html = null === html || "undefined" == typeof html ? "" : "" + html);
//             var index, chars, match, text, stack = [],
//                 last = html;
//             for (stack.last = function() {
//                     return stack[stack.length - 1]
//                 }; html;) {
//                 if (text = "", chars = !0, stack.last() && specialElements[stack.last()] ? (html = html.replace(new RegExp("(.*)<\\s*\\/\\s*" + stack.last() + "[^>]*>", "i"), function(all, text) {
//                         return text = text.replace(COMMENT_REGEXP, "$1").replace(CDATA_REGEXP, "$1"), handler.chars && handler.chars(decodeEntities(text)), ""
//                     }), parseEndTag("", stack.last())) : (0 === html.indexOf("<!--") ? (index = html.indexOf("--", 4), index >= 0 && html.lastIndexOf("-->", index) === index && (handler.comment && handler.comment(html.substring(4, index)), html = html.substring(index + 3), chars = !1)) : DOCTYPE_REGEXP.test(html) ? (match = html.match(DOCTYPE_REGEXP), match && (html = html.replace(match[0], ""), chars = !1)) : BEGING_END_TAGE_REGEXP.test(html) ? (match = html.match(END_TAG_REGEXP), match && (html = html.substring(match[0].length), match[0].replace(END_TAG_REGEXP, parseEndTag), chars = !1)) : BEGIN_TAG_REGEXP.test(html) && (match = html.match(START_TAG_REGEXP), match ? (match[4] && (html = html.substring(match[0].length), match[0].replace(START_TAG_REGEXP, parseStartTag)), chars = !1) : (text += "<", html = html.substring(1))), chars && (index = html.indexOf("<"), text += index < 0 ? html : html.substring(0, index), html = index < 0 ? "" : html.substring(index), handler.chars && handler.chars(decodeEntities(text)))), html == last) throw $sanitizeMinErr("badparse", "The sanitizer was unable to parse the following block of html: {0}", html);
//                 last = html
//             }
//             parseEndTag()
//         }

//         function decodeEntities(value) {
//             if (!value) return "";
//             var parts = spaceRe.exec(value),
//                 spaceBefore = parts[1],
//                 spaceAfter = parts[3],
//                 content = parts[2];
//             return content && (hiddenPre.innerHTML = content.replace(/</g, "&lt;"), content = "textContent" in hiddenPre ? hiddenPre.textContent : hiddenPre.innerText), spaceBefore + content + spaceAfter
//         }

//         function encodeEntities(value) {
//             return value.replace(/&/g, "&amp;").replace(SURROGATE_PAIR_REGEXP, function(value) {
//                 var hi = value.charCodeAt(0),
//                     low = value.charCodeAt(1);
//                 return "&#" + (1024 * (hi - 55296) + (low - 56320) + 65536) + ";"
//             }).replace(NON_ALPHANUMERIC_REGEXP, function(value) {
//                 return "&#" + value.charCodeAt(0) + ";"
//             }).replace(/</g, "&lt;").replace(/>/g, "&gt;")
//         }

//         function htmlSanitizeWriter(buf, uriValidator) {
//             var ignore = !1,
//                 out = angular.bind(buf, buf.push);
//             return {
//                 start: function(tag, attrs, unary) {
//                     tag = angular.lowercase(tag), !ignore && specialElements[tag] && (ignore = tag), ignore || validElements[tag] !== !0 || (out("<"), out(tag), angular.forEach(attrs, function(value, key) {
//                         var lkey = angular.lowercase(key),
//                             isImage = "img" === tag && "src" === lkey || "background" === lkey;
//                         validAttrs[lkey] !== !0 || uriAttrs[lkey] === !0 && !uriValidator(value, isImage) || (out(" "), out(key), out('="'), out(encodeEntities(value)), out('"'))
//                     }), out(unary ? "/>" : ">"))
//                 },
//                 end: function(tag) {
//                     tag = angular.lowercase(tag), ignore || validElements[tag] !== !0 || (out("</"), out(tag), out(">")), tag == ignore && (ignore = !1)
//                 },
//                 chars: function(chars) {
//                     ignore || out(encodeEntities(chars))
//                 }
//             }
//         }
//         var $sanitizeMinErr = angular.$$minErr("$sanitize"),
//             START_TAG_REGEXP = /^<((?:[a-zA-Z])[\w:-]*)((?:\s+[\w:-]+(?:\s*=\s*(?:(?:"[^"]*")|(?:'[^']*')|[^>\s]+))?)*)\s*(\/?)\s*(>?)/,
//             END_TAG_REGEXP = /^<\/\s*([\w:-]+)[^>]*>/,
//             ATTR_REGEXP = /([\w:-]+)(?:\s*=\s*(?:(?:"((?:[^"])*)")|(?:'((?:[^'])*)')|([^>\s]+)))?/g,
//             BEGIN_TAG_REGEXP = /^</,
//             BEGING_END_TAGE_REGEXP = /^<\//,
//             COMMENT_REGEXP = /<!--(.*?)-->/g,
//             DOCTYPE_REGEXP = /<!DOCTYPE([^>]*?)>/i,
//             CDATA_REGEXP = /<!\[CDATA\[(.*?)]]>/g,
//             SURROGATE_PAIR_REGEXP = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g,
//             NON_ALPHANUMERIC_REGEXP = /([^\#-~| |!])/g,
//             voidElements = makeMap("area,br,col,hr,img,wbr"),
//             optionalEndTagBlockElements = makeMap("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),
//             optionalEndTagInlineElements = makeMap("rp,rt"),
//             optionalEndTagElements = angular.extend({}, optionalEndTagInlineElements, optionalEndTagBlockElements),
//             blockElements = angular.extend({}, optionalEndTagBlockElements, makeMap("address,article,aside,blockquote,caption,center,del,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,map,menu,nav,ol,pre,script,section,table,ul")),
//             inlineElements = angular.extend({}, optionalEndTagInlineElements, makeMap("a,abbr,acronym,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,q,ruby,rp,rt,s,samp,small,span,strike,strong,sub,sup,time,tt,u,var")),
//             svgElements = makeMap("animate,animateColor,animateMotion,animateTransform,circle,defs,desc,ellipse,font-face,font-face-name,font-face-src,g,glyph,hkern,image,linearGradient,line,marker,metadata,missing-glyph,mpath,path,polygon,polyline,radialGradient,rect,set,stop,svg,switch,text,title,tspan,use"),
//             specialElements = makeMap("script,style"),
//             validElements = angular.extend({}, voidElements, blockElements, inlineElements, optionalEndTagElements, svgElements),
//             uriAttrs = makeMap("background,cite,href,longdesc,src,usemap,xlink:href"),
//             htmlAttrs = makeMap("abbr,align,alt,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,coords,dir,face,headers,height,hreflang,hspace,ismap,lang,language,nohref,nowrap,rel,rev,rows,rowspan,rules,scope,scrolling,shape,size,span,start,summary,target,title,type,valign,value,vspace,width"),
//             svgAttrs = makeMap("accent-height,accumulate,additive,alphabetic,arabic-form,ascent,attributeName,attributeType,baseProfile,bbox,begin,by,calcMode,cap-height,class,color,color-rendering,content,cx,cy,d,dx,dy,descent,display,dur,end,fill,fill-rule,font-family,font-size,font-stretch,font-style,font-variant,font-weight,from,fx,fy,g1,g2,glyph-name,gradientUnits,hanging,height,horiz-adv-x,horiz-origin-x,ideographic,k,keyPoints,keySplines,keyTimes,lang,marker-end,marker-mid,marker-start,markerHeight,markerUnits,markerWidth,mathematical,max,min,offset,opacity,orient,origin,overline-position,overline-thickness,panose-1,path,pathLength,points,preserveAspectRatio,r,refX,refY,repeatCount,repeatDur,requiredExtensions,requiredFeatures,restart,rotate,rx,ry,slope,stemh,stemv,stop-color,stop-opacity,strikethrough-position,strikethrough-thickness,stroke,stroke-dasharray,stroke-dashoffset,stroke-linecap,stroke-linejoin,stroke-miterlimit,stroke-opacity,stroke-width,systemLanguage,target,text-anchor,to,transform,type,u1,u2,underline-position,underline-thickness,unicode,unicode-range,units-per-em,values,version,viewBox,visibility,width,widths,x,x-height,x1,x2,xlink:actuate,xlink:arcrole,xlink:role,xlink:show,xlink:title,xlink:type,xml:base,xml:lang,xml:space,xmlns,xmlns:xlink,y,y1,y2,zoomAndPan"),
//             validAttrs = angular.extend({}, uriAttrs, svgAttrs, htmlAttrs),
//             hiddenPre = document.createElement("pre"),
//             spaceRe = /^(\s*)([\s\S]*?)(\s*)$/;
//         angular.module("ngSanitize", []).provider("$sanitize", $SanitizeProvider), angular.module("ngSanitize").filter("linky", ["$sanitize", function($sanitize) {
//             var LINKY_URL_REGEXP = /((ftp|https?):\/\/|(www\.)|(mailto:)?[A-Za-z0-9._%+-]+@)\S*[^\s.;,(){}<>"\u201d\u2019]/,
//                 MAILTO_REGEXP = /^mailto:/;
//             return function(text, target) {
//                 function addText(text) {
//                     text && html.push(sanitizeText(text))
//                 }

//                 function addLink(url, text) {
//                     html.push("<a "), angular.isDefined(target) && html.push('target="', target, '" '), html.push('href="', url.replace(/"/g, "&quot;"), '">'), addText(text), html.push("</a>")
//                 }
//                 if (!text) return text;
//                 for (var match, url, i, raw = text, html = []; match = raw.match(LINKY_URL_REGEXP);) url = match[0], match[2] || match[4] || (url = (match[3] ? "http://" : "mailto:") + url), i = match.index, addText(raw.substr(0, i)), addLink(url, match[0].replace(MAILTO_REGEXP, "")), raw = raw.substring(i + match[0].length);
//                 return addText(raw), $sanitize(html.join(""))
//             }
//         }])
//     }(window, window.angular);
// var deviceIsAndroid = navigator.userAgent.indexOf("Android") > 0,
//     deviceIsIOS = /iP(ad|hone|od)/.test(navigator.userAgent),
//     deviceIsIOS4 = deviceIsIOS && /OS 4_\d(_\d)?/.test(navigator.userAgent),
//     deviceIsIOSWithBadTarget = deviceIsIOS && /OS ([6-9]|\d{2})_\d/.test(navigator.userAgent),
//     deviceIsBlackBerry10 = navigator.userAgent.indexOf("BB10") > 0;
// FastClick.prototype.needsClick = function(target) {
//         "use strict";
//         switch (target.nodeName.toLowerCase()) {
//             case "button":
//             case "select":
//             case "textarea":
//                 if (target.disabled) return !0;
//                 break;
//             case "input":
//                 if (deviceIsIOS && "file" === target.type || target.disabled) return !0;
//                 break;
//             case "label":
//             case "video":
//                 return !0
//         }
//         return /\bneedsclick\b/.test(target.className)
//     }, FastClick.prototype.needsFocus = function(target) {
//         "use strict";
//         switch (target.nodeName.toLowerCase()) {
//             case "textarea":
//                 return !0;
//             case "select":
//                 return !deviceIsAndroid;
//             case "input":
//                 switch (target.type) {
//                     case "button":
//                     case "checkbox":
//                     case "file":
//                     case "image":
//                     case "radio":
//                     case "submit":
//                         return !1
//                 }
//                 return !target.disabled && !target.readOnly;
//             default:
//                 return /\bneedsfocus\b/.test(target.className)
//         }
//     }, FastClick.prototype.sendClick = function(targetElement, event) {
//         "use strict";
//         var clickEvent, touch;
//         document.activeElement && document.activeElement !== targetElement && document.activeElement.blur(), touch = event.changedTouches[0], clickEvent = document.createEvent("MouseEvents"), clickEvent.initMouseEvent(this.determineEventType(targetElement), !0, !0, window, 1, touch.screenX, touch.screenY, touch.clientX, touch.clientY, !1, !1, !1, !1, 0, null), clickEvent.forwardedTouchEvent = !0, targetElement.dispatchEvent(clickEvent)
//     }, FastClick.prototype.determineEventType = function(targetElement) {
//         "use strict";
//         return deviceIsAndroid && "select" === targetElement.tagName.toLowerCase() ? "mousedown" : "click"
//     }, FastClick.prototype.focus = function(targetElement) {
//         "use strict";
//         var length;
//         deviceIsIOS && targetElement.setSelectionRange && 0 !== targetElement.type.indexOf("date") && "time" !== targetElement.type ? (length = targetElement.value.length, targetElement.setSelectionRange(length, length)) : targetElement.focus()
//     }, FastClick.prototype.updateScrollParent = function(targetElement) {
//         "use strict";
//         var scrollParent, parentElement;
//         if (scrollParent = targetElement.fastClickScrollParent, !scrollParent || !scrollParent.contains(targetElement)) {
//             parentElement = targetElement;
//             do {
//                 if (parentElement.scrollHeight > parentElement.offsetHeight) {
//                     scrollParent = parentElement, targetElement.fastClickScrollParent = parentElement;
//                     break
//                 }
//                 parentElement = parentElement.parentElement
//             } while (parentElement)
//         }
//         scrollParent && (scrollParent.fastClickLastScrollTop = scrollParent.scrollTop)
//     }, FastClick.prototype.getTargetElementFromEventTarget = function(eventTarget) {
//         "use strict";
//         return eventTarget.nodeType === Node.TEXT_NODE ? eventTarget.parentNode : eventTarget
//     }, FastClick.prototype.onTouchStart = function(event) {
//         "use strict";
//         var targetElement, touch, selection;
//         if (event.targetTouches.length > 1) return !0;
//         if (targetElement = this.getTargetElementFromEventTarget(event.target), touch = event.targetTouches[0], deviceIsIOS) {
//             if (selection = window.getSelection(), selection.rangeCount && !selection.isCollapsed) return !0;
//             if (!deviceIsIOS4) {
//                 if (touch.identifier && touch.identifier === this.lastTouchIdentifier) return event.preventDefault(), !1;
//                 this.lastTouchIdentifier = touch.identifier, this.updateScrollParent(targetElement)
//             }
//         }
//         return this.trackingClick = !0, this.trackingClickStart = event.timeStamp, this.targetElement = targetElement, this.touchStartX = touch.pageX, this.touchStartY = touch.pageY, event.timeStamp - this.lastClickTime < this.tapDelay && event.preventDefault(), !0
//     }, FastClick.prototype.touchHasMoved = function(event) {
//         "use strict";
//         var touch = event.changedTouches[0],
//             boundary = this.touchBoundary;
//         return Math.abs(touch.pageX - this.touchStartX) > boundary || Math.abs(touch.pageY - this.touchStartY) > boundary
//     }, FastClick.prototype.onTouchMove = function(event) {
//         "use strict";
//         return !this.trackingClick || ((this.targetElement !== this.getTargetElementFromEventTarget(event.target) || this.touchHasMoved(event)) && (this.trackingClick = !1, this.targetElement = null), !0)
//     }, FastClick.prototype.findControl = function(labelElement) {
//         "use strict";
//         return void 0 !== labelElement.control ? labelElement.control : labelElement.htmlFor ? document.getElementById(labelElement.htmlFor) : labelElement.querySelector("button, input:not([type=hidden]), keygen, meter, output, progress, select, textarea")
//     }, FastClick.prototype.onTouchEnd = function(event) {
//         "use strict";
//         var forElement, trackingClickStart, targetTagName, scrollParent, touch, targetElement = this.targetElement;
//         if (!this.trackingClick) return !0;
//         if (event.timeStamp - this.lastClickTime < this.tapDelay) return this.cancelNextClick = !0, !0;
//         if (this.cancelNextClick = !1, this.lastClickTime = event.timeStamp, trackingClickStart = this.trackingClickStart, this.trackingClick = !1, this.trackingClickStart = 0, deviceIsIOSWithBadTarget && (touch = event.changedTouches[0], targetElement = document.elementFromPoint(touch.pageX - window.pageXOffset, touch.pageY - window.pageYOffset) || targetElement, targetElement.fastClickScrollParent = this.targetElement.fastClickScrollParent), targetTagName = targetElement.tagName.toLowerCase(), "label" === targetTagName) {
//             if (forElement = this.findControl(targetElement)) {
//                 if (this.focus(targetElement), deviceIsAndroid) return !1;
//                 targetElement = forElement
//             }
//         } else if (this.needsFocus(targetElement)) return event.timeStamp - trackingClickStart > 100 || deviceIsIOS && window.top !== window && "input" === targetTagName ? (this.targetElement = null, !1) : (this.focus(targetElement), this.sendClick(targetElement, event), deviceIsIOS && "select" === targetTagName || (this.targetElement = null, event.preventDefault()), !1);
//         return !(!deviceIsIOS || deviceIsIOS4 || (scrollParent = targetElement.fastClickScrollParent, !scrollParent || scrollParent.fastClickLastScrollTop === scrollParent.scrollTop)) || (this.needsClick(targetElement) || (event.preventDefault(), this.sendClick(targetElement, event)), !1)
//     }, FastClick.prototype.onTouchCancel = function() {
//         "use strict";
//         this.trackingClick = !1, this.targetElement = null
//     }, FastClick.prototype.onMouse = function(event) {
//         "use strict";
//         return !this.targetElement || (!!event.forwardedTouchEvent || (!event.cancelable || (!(!this.needsClick(this.targetElement) || this.cancelNextClick) || (event.stopImmediatePropagation ? event.stopImmediatePropagation() : event.propagationStopped = !0, event.stopPropagation(), event.preventDefault(), !1))))
//     }, FastClick.prototype.onClick = function(event) {
//         "use strict";
//         var permitted;
//         return this.trackingClick ? (this.targetElement = null, this.trackingClick = !1, !0) : "submit" === event.target.type && 0 === event.detail || (permitted = this.onMouse(event), permitted || (this.targetElement = null), permitted)
//     }, FastClick.prototype.destroy = function() {
//         "use strict";
//         var layer = this.layer;
//         deviceIsAndroid && (layer.removeEventListener("mouseover", this.onMouse, !0), layer.removeEventListener("mousedown", this.onMouse, !0), layer.removeEventListener("mouseup", this.onMouse, !0)), layer.removeEventListener("click", this.onClick, !0), layer.removeEventListener("touchstart", this.onTouchStart, !1), layer.removeEventListener("touchmove", this.onTouchMove, !1), layer.removeEventListener("touchend", this.onTouchEnd, !1), layer.removeEventListener("touchcancel", this.onTouchCancel, !1)
//     }, FastClick.notNeeded = function(layer) {
//         "use strict";
//         var metaViewport, chromeVersion, blackberryVersion;
//         if ("undefined" == typeof window.ontouchstart) return !0;
//         if (chromeVersion = +(/Chrome\/([0-9]+)/.exec(navigator.userAgent) || [, 0])[1]) {
//             if (!deviceIsAndroid) return !0;
//             if (metaViewport = document.querySelector("meta[name=viewport]")) {
//                 if (metaViewport.content.indexOf("user-scalable=no") !== -1) return !0;
//                 if (chromeVersion > 31 && document.documentElement.scrollWidth <= window.outerWidth) return !0
//             }
//         }
//         if (deviceIsBlackBerry10 && (blackberryVersion = navigator.userAgent.match(/Version\/([0-9]*)\.([0-9]*)/), blackberryVersion[1] >= 10 && blackberryVersion[2] >= 3 && (metaViewport = document.querySelector("meta[name=viewport]")))) {
//             if (metaViewport.content.indexOf("user-scalable=no") !== -1) return !0;
//             if (document.documentElement.scrollWidth <= window.outerWidth) return !0
//         }
//         return "none" === layer.style.msTouchAction
//     }, FastClick.attach = function(layer, options) {
//         "use strict";
//         return new FastClick(layer, options)
//     }, "function" == typeof define && "object" == typeof define.amd && define.amd ? define(function() {
//         "use strict";
//         return FastClick
//     }) : "undefined" != typeof module && module.exports ? (module.exports = FastClick.attach, module.exports.FastClick = FastClick) : window.FastClick = FastClick,
//     function(factory) {
//         if ("function" == typeof define && define.amd) define(factory);
//         else if ("object" == typeof exports) module.exports = factory();
//         else {
//             var _OldCookies = window.Cookies,
//                 api = window.Cookies = factory();
//             api.noConflict = function() {
//                 return window.Cookies = _OldCookies, api
//             }
//         }
//     }(function() {
//         function extend() {
//             for (var i = 0, result = {}; i < arguments.length; i++) {
//                 var attributes = arguments[i];
//                 for (var key in attributes) result[key] = attributes[key]
//             }
//             return result
//         }

//         function init(converter) {
//             function api(key, value, attributes) {
//                 var result;
//                 if (arguments.length > 1) {
//                     if (attributes = extend({
//                             path: "/"
//                         }, api.defaults, attributes), "number" == typeof attributes.expires) {
//                         var expires = new Date;
//                         expires.setMilliseconds(expires.getMilliseconds() + 864e5 * attributes.expires), attributes.expires = expires
//                     }
//                     try {
//                         result = JSON.stringify(value), /^[\{\[]/.test(result) && (value = result)
//                     } catch (e) {}
//                     return value = encodeURIComponent(String(value)), value = value.replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g, decodeURIComponent), key = encodeURIComponent(String(key)), key = key.replace(/%(23|24|26|2B|5E|60|7C)/g, decodeURIComponent), key = key.replace(/[\(\)]/g, escape), document.cookie = [key, "=", value, attributes.expires && "; expires=" + attributes.expires.toUTCString(), attributes.path && "; path=" + attributes.path, attributes.domain && "; domain=" + attributes.domain, attributes.secure ? "; secure" : ""].join("")
//                 }
//                 key || (result = {});
//                 for (var cookies = document.cookie ? document.cookie.split("; ") : [], rdecode = /(%[0-9A-Z]{2})+/g, i = 0; i < cookies.length; i++) {
//                     var parts = cookies[i].split("="),
//                         name = parts[0].replace(rdecode, decodeURIComponent),
//                         cookie = parts.slice(1).join("=");
//                     '"' === cookie.charAt(0) && (cookie = cookie.slice(1, -1));
//                     try {
//                         if (cookie = converter && converter(cookie, name) || cookie.replace(rdecode, decodeURIComponent), this.json) try {
//                             cookie = JSON.parse(cookie)
//                         } catch (e) {}
//                         if (key === name) {
//                             result = cookie;
//                             break
//                         }
//                         key || (result[name] = cookie)
//                     } catch (e) {}
//                 }
//                 return result
//             }
//             return api.get = api.set = api, api.getJSON = function() {
//                 return api.apply({
//                     json: !0
//                 }, [].slice.call(arguments))
//             }, api.defaults = {}, api.remove = function(key, attributes) {
//                 api(key, "", extend(attributes, {
//                     expires: -1
//                 }))
//             }, api.withConverter = init, api
//         }
//         return init()
//     });
// var LZString = function() {
//     function o(o, r) {
//         if (!t[o]) {
//             t[o] = {};
//             for (var n = 0; n < o.length; n++) t[o][o.charAt(n)] = n
//         }
//         return t[o][r]
//     }
//     var r = String.fromCharCode,
//         n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
//         e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",
//         t = {},
//         i = {
//             compressToBase64: function(o) {
//                 if (null == o) return "";
//                 var r = i._compress(o, 6, function(o) {
//                     return n.charAt(o)
//                 });
//                 switch (r.length % 4) {
//                     default:
//                         case 0:
//                         return r;
//                     case 1:
//                             return r + "===";
//                     case 2:
//                             return r + "==";
//                     case 3:
//                             return r + "="
//                 }
//             },
//             decompressFromBase64: function(r) {
//                 return null == r ? "" : "" == r ? null : i._decompress(r.length, 32, function(e) {
//                     return o(n, r.charAt(e))
//                 })
//             },
//             compressToUTF16: function(o) {
//                 return null == o ? "" : i._compress(o, 15, function(o) {
//                     return r(o + 32)
//                 }) + " "
//             },
//             decompressFromUTF16: function(o) {
//                 return null == o ? "" : "" == o ? null : i._decompress(o.length, 16384, function(r) {
//                     return o.charCodeAt(r) - 32
//                 })
//             },
//             compressToUint8Array: function(o) {
//                 for (var r = i.compress(o), n = new Uint8Array(2 * r.length), e = 0, t = r.length; t > e; e++) {
//                     var s = r.charCodeAt(e);
//                     n[2 * e] = s >>> 8, n[2 * e + 1] = s % 256
//                 }
//                 return n
//             },
//             decompressFromUint8Array: function(o) {
//                 if (null === o || void 0 === o) return i.decompress(o);
//                 for (var n = new Array(o.length / 2), e = 0, t = n.length; t > e; e++) n[e] = 256 * o[2 * e] + o[2 * e + 1];
//                 var s = [];
//                 return n.forEach(function(o) {
//                     s.push(r(o))
//                 }), i.decompress(s.join(""))
//             },
//             compressToEncodedURIComponent: function(o) {
//                 return null == o ? "" : i._compress(o, 6, function(o) {
//                     return e.charAt(o)
//                 })
//             },
//             decompressFromEncodedURIComponent: function(r) {
//                 return null == r ? "" : "" == r ? null : (r = r.replace(/ /g, "+"), i._decompress(r.length, 32, function(n) {
//                     return o(e, r.charAt(n))
//                 }))
//             },
//             compress: function(o) {
//                 return i._compress(o, 16, function(o) {
//                     return r(o)
//                 })
//             },
//             _compress: function(o, r, n) {
//                 if (null == o) return "";
//                 var e, t, i, s = {},
//                     p = {},
//                     u = "",
//                     c = "",
//                     a = "",
//                     l = 2,
//                     f = 3,
//                     h = 2,
//                     d = [],
//                     m = 0,
//                     v = 0;
//                 for (i = 0; i < o.length; i += 1)
//                     if (u = o.charAt(i), Object.prototype.hasOwnProperty.call(s, u) || (s[u] = f++, p[u] = !0), c = a + u, Object.prototype.hasOwnProperty.call(s, c)) a = c;
//                     else {
//                         if (Object.prototype.hasOwnProperty.call(p, a)) {
//                             if (a.charCodeAt(0) < 256) {
//                                 for (e = 0; h > e; e++) m <<= 1, v == r - 1 ? (v = 0, d.push(n(m)), m = 0) : v++;
//                                 for (t = a.charCodeAt(0), e = 0; 8 > e; e++) m = m << 1 | 1 & t, v == r - 1 ? (v = 0, d.push(n(m)), m = 0) : v++, t >>= 1
//                             } else {
//                                 for (t = 1, e = 0; h > e; e++) m = m << 1 | t, v == r - 1 ? (v = 0, d.push(n(m)), m = 0) : v++, t = 0;
//                                 for (t = a.charCodeAt(0), e = 0; 16 > e; e++) m = m << 1 | 1 & t, v == r - 1 ? (v = 0, d.push(n(m)), m = 0) : v++, t >>= 1
//                             }
//                             l--, 0 == l && (l = Math.pow(2, h), h++), delete p[a]
//                         } else
//                             for (t = s[a], e = 0; h > e; e++) m = m << 1 | 1 & t, v == r - 1 ? (v = 0, d.push(n(m)), m = 0) : v++, t >>= 1;
//                         l--, 0 == l && (l = Math.pow(2, h), h++), s[c] = f++, a = String(u)
//                     }
//                 if ("" !== a) {
//                     if (Object.prototype.hasOwnProperty.call(p, a)) {
//                         if (a.charCodeAt(0) < 256) {
//                             for (e = 0; h > e; e++) m <<= 1, v == r - 1 ? (v = 0, d.push(n(m)), m = 0) : v++;
//                             for (t = a.charCodeAt(0), e = 0; 8 > e; e++) m = m << 1 | 1 & t, v == r - 1 ? (v = 0, d.push(n(m)), m = 0) : v++, t >>= 1
//                         } else {
//                             for (t = 1, e = 0; h > e; e++) m = m << 1 | t, v == r - 1 ? (v = 0, d.push(n(m)), m = 0) : v++, t = 0;
//                             for (t = a.charCodeAt(0), e = 0; 16 > e; e++) m = m << 1 | 1 & t, v == r - 1 ? (v = 0, d.push(n(m)), m = 0) : v++, t >>= 1
//                         }
//                         l--, 0 == l && (l = Math.pow(2, h), h++), delete p[a]
//                     } else
//                         for (t = s[a], e = 0; h > e; e++) m = m << 1 | 1 & t, v == r - 1 ? (v = 0, d.push(n(m)), m = 0) : v++, t >>= 1;
//                     l--, 0 == l && (l = Math.pow(2, h), h++)
//                 }
//                 for (t = 2, e = 0; h > e; e++) m = m << 1 | 1 & t, v == r - 1 ? (v = 0, d.push(n(m)), m = 0) : v++, t >>= 1;
//                 for (;;) {
//                     if (m <<= 1, v == r - 1) {
//                         d.push(n(m));
//                         break
//                     }
//                     v++
//                 }
//                 return d.join("")
//             },
//             decompress: function(o) {
//                 return null == o ? "" : "" == o ? null : i._decompress(o.length, 32768, function(r) {
//                     return o.charCodeAt(r)
//                 })
//             },
//             _decompress: function(o, n, e) {
//                 var t, i, s, p, u, c, a, l, f = [],
//                     h = 4,
//                     d = 4,
//                     m = 3,
//                     v = "",
//                     w = [],
//                     A = {
//                         val: e(0),
//                         position: n,
//                         index: 1
//                     };
//                 for (i = 0; 3 > i; i += 1) f[i] = i;
//                 for (p = 0, c = Math.pow(2, 2), a = 1; a != c;) u = A.val & A.position, A.position >>= 1, 0 == A.position && (A.position = n, A.val = e(A.index++)), p |= (u > 0 ? 1 : 0) * a, a <<= 1;
//                 switch (t = p) {
//                     case 0:
//                         for (p = 0, c = Math.pow(2, 8), a = 1; a != c;) u = A.val & A.position, A.position >>= 1, 0 == A.position && (A.position = n, A.val = e(A.index++)), p |= (u > 0 ? 1 : 0) * a, a <<= 1;
//                         l = r(p);
//                         break;
//                     case 1:
//                         for (p = 0, c = Math.pow(2, 16), a = 1; a != c;) u = A.val & A.position, A.position >>= 1, 0 == A.position && (A.position = n, A.val = e(A.index++)), p |= (u > 0 ? 1 : 0) * a, a <<= 1;
//                         l = r(p);
//                         break;
//                     case 2:
//                         return ""
//                 }
//                 for (f[3] = l, s = l, w.push(l);;) {
//                     if (A.index > o) return "";
//                     for (p = 0, c = Math.pow(2, m), a = 1; a != c;) u = A.val & A.position, A.position >>= 1, 0 == A.position && (A.position = n, A.val = e(A.index++)), p |= (u > 0 ? 1 : 0) * a, a <<= 1;
//                     switch (l = p) {
//                         case 0:
//                             for (p = 0, c = Math.pow(2, 8), a = 1; a != c;) u = A.val & A.position, A.position >>= 1, 0 == A.position && (A.position = n, A.val = e(A.index++)), p |= (u > 0 ? 1 : 0) * a, a <<= 1;
//                             f[d++] = r(p), l = d - 1, h--;
//                             break;
//                         case 1:
//                             for (p = 0, c = Math.pow(2, 16), a = 1; a != c;) u = A.val & A.position, A.position >>= 1, 0 == A.position && (A.position = n, A.val = e(A.index++)), p |= (u > 0 ? 1 : 0) * a, a <<= 1;
//                             f[d++] = r(p), l = d - 1, h--;
//                             break;
//                         case 2:
//                             return w.join("")
//                     }
//                     if (0 == h && (h = Math.pow(2, m), m++), f[l]) v = f[l];
//                     else {
//                         if (l !== d) return null;
//                         v = s + s.charAt(0)
//                     }
//                     w.push(v), f[d++] = s + v.charAt(0), h--, s = v, 0 == h && (h = Math.pow(2, m), m++)
//                 }
//             }
//         };
//     return i
// }();
// "function" == typeof define && define.amd ? define(function() {
//         return LZString
//     }) : "undefined" != typeof module && null != module && (module.exports = LZString),
//     function(q, F) {
//         var u = "undefined" != typeof module;
//         u && (q = global, q.JS_MD5_TEST && (q.navigator = {
//             userAgent: "Firefox"
//         }));
//         var r, C = (q.JS_MD5_TEST || !u) && -1 != navigator.userAgent.indexOf("Firefox"),
//             y = !q.JS_MD5_TEST && "undefined" != typeof ArrayBuffer,
//             f = "0123456789abcdef".split(""),
//             D = [128, 32768, 8388608, -2147483648],
//             t = [0, 8, 16, 24],
//             e = [];
//         if (y) {
//             var A = new ArrayBuffer(68);
//             r = new Uint8Array(A), e = new Uint32Array(A)
//         }
//         var x = function(g) {
//             var q = "string" != typeof g;
//             q && g.constructor == ArrayBuffer && (g = new Uint8Array(g));
//             var k, l, m, n, b, a, d, c, h, u = !0,
//                 x = !1,
//                 p = 0,
//                 v = 0,
//                 z = 0,
//                 w = g.length;
//             e[16] = 0;
//             do {
//                 if (e[0] = e[16], e[16] = e[1] = e[2] = e[3] = e[4] = e[5] = e[6] = e[7] = e[8] = e[9] = e[10] = e[11] = e[12] = e[13] = e[14] = e[15] = 0, q)
//                     if (y)
//                         for (a = v; p < w && 64 > a; ++p) r[a++] = g[p];
//                     else
//                         for (a = v; p < w && 64 > a; ++p) e[a >> 2] |= g[p] << t[3 & a++];
//                 else if (y)
//                     for (a = v; p < w && 64 > a; ++p) b = g.charCodeAt(p), 128 > b ? r[a++] = b : (2048 > b ? r[a++] = 192 | b >> 6 : (55296 > b || 57344 <= b ? r[a++] = 224 | b >> 12 : (b = 65536 + ((1023 & b) << 10 | 1023 & g.charCodeAt(++p)), r[a++] = 240 | b >> 18, r[a++] = 128 | b >> 12 & 63), r[a++] = 128 | b >> 6 & 63), r[a++] = 128 | 63 & b);
//                 else
//                     for (a = v; p < w && 64 > a; ++p) b = g.charCodeAt(p), 128 > b ? e[a >> 2] |= b << t[3 & a++] : (2048 > b ? e[a >> 2] |= (192 | b >> 6) << t[3 & a++] : (55296 > b || 57344 <= b ? e[a >> 2] |= (224 | b >> 12) << t[3 & a++] : (b = 65536 + ((1023 & b) << 10 | 1023 & g.charCodeAt(++p)), e[a >> 2] |= (240 | b >> 18) << t[3 & a++], e[a >> 2] |= (128 | b >> 12 & 63) << t[3 & a++]), e[a >> 2] |= (128 | b >> 6 & 63) << t[3 & a++]), e[a >> 2] |= (128 | 63 & b) << t[3 & a++]);
//                 z += a - v, v = a - 64, p == w && (e[a >> 2] |= D[3 & a], ++p), p > w && 56 > a && (e[14] = z << 3, x = !0), u ? (b = e[0] - 680876937, b = (b << 7 | b >>> 25) - 271733879 << 0, c = (-1732584194 ^ 2004318071 & b) + e[1] - 117830708, c = (c << 12 | c >>> 20) + b << 0, d = (-271733879 ^ c & (b ^ -271733879)) + e[2] - 1126478375, d = (d << 17 | d >>> 15) + c << 0, a = (b ^ d & (c ^ b)) + e[3] - 1316259209) : (b = k, a = l, d = m, c = n, b += (c ^ a & (d ^ c)) + e[0] - 680876936, b = (b << 7 | b >>> 25) + a << 0, c += (d ^ b & (a ^ d)) + e[1] - 389564586, c = (c << 12 | c >>> 20) + b << 0, d += (a ^ c & (b ^ a)) + e[2] + 606105819, d = (d << 17 | d >>> 15) + c << 0, a += (b ^ d & (c ^ b)) + e[3] - 1044525330), a = (a << 22 | a >>> 10) + d << 0, b += (c ^ a & (d ^ c)) + e[4] - 176418897, b = (b << 7 | b >>> 25) + a << 0, c += (d ^ b & (a ^ d)) + e[5] + 1200080426, c = (c << 12 | c >>> 20) + b << 0, d += (a ^ c & (b ^ a)) + e[6] - 1473231341, d = (d << 17 | d >>> 15) + c << 0, a += (b ^ d & (c ^ b)) + e[7] - 45705983, a = (a << 22 | a >>> 10) + d << 0, b += (c ^ a & (d ^ c)) + e[8] + 1770035416, b = (b << 7 | b >>> 25) + a << 0, c += (d ^ b & (a ^ d)) + e[9] - 1958414417, c = (c << 12 | c >>> 20) + b << 0, d += (a ^ c & (b ^ a)) + e[10] - 42063, d = (d << 17 | d >>> 15) + c << 0, a += (b ^ d & (c ^ b)) + e[11] - 1990404162, a = (a << 22 | a >>> 10) + d << 0, b += (c ^ a & (d ^ c)) + e[12] + 1804603682, b = (b << 7 | b >>> 25) + a << 0, c += (d ^ b & (a ^ d)) + e[13] - 40341101, c = (c << 12 | c >>> 20) + b << 0, d += (a ^ c & (b ^ a)) + e[14] - 1502002290, d = (d << 17 | d >>> 15) + c << 0, a += (b ^ d & (c ^ b)) + e[15] + 1236535329, a = (a << 22 | a >>> 10) + d << 0, b += (d ^ c & (a ^ d)) + e[1] - 165796510, b = (b << 5 | b >>> 27) + a << 0, c += (a ^ d & (b ^ a)) + e[6] - 1069501632, c = (c << 9 | c >>> 23) + b << 0, d += (b ^ a & (c ^ b)) + e[11] + 643717713, d = (d << 14 | d >>> 18) + c << 0, a += (c ^ b & (d ^ c)) + e[0] - 373897302, a = (a << 20 | a >>> 12) + d << 0, b += (d ^ c & (a ^ d)) + e[5] - 701558691, b = (b << 5 | b >>> 27) + a << 0, c += (a ^ d & (b ^ a)) + e[10] + 38016083, c = (c << 9 | c >>> 23) + b << 0, d += (b ^ a & (c ^ b)) + e[15] - 660478335, d = (d << 14 | d >>> 18) + c << 0, a += (c ^ b & (d ^ c)) + e[4] - 405537848, a = (a << 20 | a >>> 12) + d << 0, b += (d ^ c & (a ^ d)) + e[9] + 568446438, b = (b << 5 | b >>> 27) + a << 0, c += (a ^ d & (b ^ a)) + e[14] - 1019803690, c = (c << 9 | c >>> 23) + b << 0, d += (b ^ a & (c ^ b)) + e[3] - 187363961, d = (d << 14 | d >>> 18) + c << 0, a += (c ^ b & (d ^ c)) + e[8] + 1163531501, a = (a << 20 | a >>> 12) + d << 0, b += (d ^ c & (a ^ d)) + e[13] - 1444681467, b = (b << 5 | b >>> 27) + a << 0, c += (a ^ d & (b ^ a)) + e[2] - 51403784, c = (c << 9 | c >>> 23) + b << 0, d += (b ^ a & (c ^ b)) + e[7] + 1735328473, d = (d << 14 | d >>> 18) + c << 0, a += (c ^ b & (d ^ c)) + e[12] - 1926607734, a = (a << 20 | a >>> 12) + d << 0, h = a ^ d, b += (h ^ c) + e[5] - 378558, b = (b << 4 | b >>> 28) + a << 0, c += (h ^ b) + e[8] - 2022574463, c = (c << 11 | c >>> 21) + b << 0, h = c ^ b, d += (h ^ a) + e[11] + 1839030562, d = (d << 16 | d >>> 16) + c << 0, a += (h ^ d) + e[14] - 35309556, a = (a << 23 | a >>> 9) + d << 0, h = a ^ d, b += (h ^ c) + e[1] - 1530992060, b = (b << 4 | b >>> 28) + a << 0, c += (h ^ b) + e[4] + 1272893353, c = (c << 11 | c >>> 21) + b << 0, h = c ^ b, d += (h ^ a) + e[7] - 155497632, d = (d << 16 | d >>> 16) + c << 0, a += (h ^ d) + e[10] - 1094730640, a = (a << 23 | a >>> 9) + d << 0, h = a ^ d, b += (h ^ c) + e[13] + 681279174, b = (b << 4 | b >>> 28) + a << 0, c += (h ^ b) + e[0] - 358537222, c = (c << 11 | c >>> 21) + b << 0, h = c ^ b, d += (h ^ a) + e[3] - 722521979, d = (d << 16 | d >>> 16) + c << 0, a += (h ^ d) + e[6] + 76029189, a = (a << 23 | a >>> 9) + d << 0, h = a ^ d, b += (h ^ c) + e[9] - 640364487, b = (b << 4 | b >>> 28) + a << 0, c += (h ^ b) + e[12] - 421815835, c = (c << 11 | c >>> 21) + b << 0, h = c ^ b, d += (h ^ a) + e[15] + 530742520, d = (d << 16 | d >>> 16) + c << 0, a += (h ^ d) + e[2] - 995338651, a = (a << 23 | a >>> 9) + d << 0, b += (d ^ (a | ~c)) + e[0] - 198630844, b = (b << 6 | b >>> 26) + a << 0, c += (a ^ (b | ~d)) + e[7] + 1126891415, c = (c << 10 | c >>> 22) + b << 0, d += (b ^ (c | ~a)) + e[14] - 1416354905, d = (d << 15 | d >>> 17) + c << 0, a += (c ^ (d | ~b)) + e[5] - 57434055, a = (a << 21 | a >>> 11) + d << 0, b += (d ^ (a | ~c)) + e[12] + 1700485571, b = (b << 6 | b >>> 26) + a << 0, c += (a ^ (b | ~d)) + e[3] - 1894986606, c = (c << 10 | c >>> 22) + b << 0, d += (b ^ (c | ~a)) + e[10] - 1051523, d = (d << 15 | d >>> 17) + c << 0, a += (c ^ (d | ~b)) + e[1] - 2054922799, a = (a << 21 | a >>> 11) + d << 0, b += (d ^ (a | ~c)) + e[8] + 1873313359, b = (b << 6 | b >>> 26) + a << 0, c += (a ^ (b | ~d)) + e[15] - 30611744, c = (c << 10 | c >>> 22) + b << 0, d += (b ^ (c | ~a)) + e[6] - 1560198380, d = (d << 15 | d >>> 17) + c << 0, a += (c ^ (d | ~b)) + e[13] + 1309151649, a = (a << 21 | a >>> 11) + d << 0, b += (d ^ (a | ~c)) + e[4] - 145523070, b = (b << 6 | b >>> 26) + a << 0, c += (a ^ (b | ~d)) + e[11] - 1120210379, c = (c << 10 | c >>> 22) + b << 0, d += (b ^ (c | ~a)) + e[2] + 718787259, d = (d << 15 | d >>> 17) + c << 0, a += (c ^ (d | ~b)) + e[9] - 343485551, a = (a << 21 | a >>> 11) + d << 0, u ? (k = b + 1732584193 << 0, l = a - 271733879 << 0, m = d - 1732584194 << 0, n = c + 271733878 << 0, u = !1) : (k = k + b << 0, l = l + a << 0, m = m + d << 0, n = n + c << 0)
//             } while (!x);
//             return C ? (g = f[k >> 4 & 15] + f[15 & k], g += f[k >> 12 & 15] + f[k >> 8 & 15], g += f[k >> 20 & 15] + f[k >> 16 & 15], g += f[k >> 28 & 15] + f[k >> 24 & 15], g += f[l >> 4 & 15] + f[15 & l], g += f[l >> 12 & 15] + f[l >> 8 & 15], g += f[l >> 20 & 15] + f[l >> 16 & 15], g += f[l >> 28 & 15] + f[l >> 24 & 15], g += f[m >> 4 & 15] + f[15 & m], g += f[m >> 12 & 15] + f[m >> 8 & 15], g += f[m >> 20 & 15] + f[m >> 16 & 15], g += f[m >> 28 & 15] + f[m >> 24 & 15], g += f[n >> 4 & 15] + f[15 & n], g += f[n >> 12 & 15] + f[n >> 8 & 15], g += f[n >> 20 & 15] + f[n >> 16 & 15], g += f[n >> 28 & 15] + f[n >> 24 & 15]) : f[k >> 4 & 15] + f[15 & k] + f[k >> 12 & 15] + f[k >> 8 & 15] + f[k >> 20 & 15] + f[k >> 16 & 15] + f[k >> 28 & 15] + f[k >> 24 & 15] + f[l >> 4 & 15] + f[15 & l] + f[l >> 12 & 15] + f[l >> 8 & 15] + f[l >> 20 & 15] + f[l >> 16 & 15] + f[l >> 28 & 15] + f[l >> 24 & 15] + f[m >> 4 & 15] + f[15 & m] + f[m >> 12 & 15] + f[m >> 8 & 15] + f[m >> 20 & 15] + f[m >> 16 & 15] + f[m >> 28 & 15] + f[m >> 24 & 15] + f[n >> 4 & 15] + f[15 & n] + f[n >> 12 & 15] + f[n >> 8 & 15] + f[n >> 20 & 15] + f[n >> 16 & 15] + f[n >> 28 & 15] + f[n >> 24 & 15]
//         };
//         if (!q.JS_MD5_TEST && u) {
//             var B = require("crypto"),
//                 E = require("buffer").Buffer;
//             module.exports = function(e) {
//                 return "string" == typeof e ? 80 >= e.length || 183 >= e.length && !/[^\x00-\x7F]/.test(e) ? x(e) : B.createHash("md5").update(e, "utf8").digest("hex") : (e.constructor == ArrayBuffer && (e = new Uint8Array(e)), 370 >= e.length ? x(e) : B.createHash("md5").update(new E(e)).digest("hex"))
//             }
//         } else q && (q.md5 = x)
//     }(this),
//     function(angular) {
//         "use strict";

//         function vBusyDirective($document, buttonConfig) {
//             return {
//                 restrict: "A",
//                 scope: {
//                     isBusy: "=vBusy",
//                     busyLabel: "@vBusyLabel"
//                 },
//                 compile: function(tElement) {
//                     var labelElement = angular.element(tElement.find("span"));
//                     return labelElement[0] || (tElement.html("<span>" + tElement.html() + "</span>"), labelElement = angular.element(tElement.find("span"))),
//                         function(scope, iElement) {
//                             var idleLabelHtml = labelElement.html(),
//                                 busyLabelHtml = scope.busyLabel || buttonConfig.busyLabel;
//                             scope.$watch("isBusy", function(value) {
//                                 value ? (iElement.addClass(buttonConfig.classes.isBusyState), labelElement.html(busyLabelHtml)) : (iElement.removeClass(buttonConfig.classes.isBusyState), labelElement.html(idleLabelHtml))
//                             })
//                         }
//                 }
//             }
//         }

//         function vPressableDirective($document, buttonConfig) {
//             return {
//                 restrict: "A",
//                 link: function(scope, iElement) {
//                     function makeRipple(posX, posY) {
//                         var top, left, rect = iElement[0].getBoundingClientRect(),
//                             ripple = iElement[0].querySelector("." + buttonConfig.classes.ripple);
//                         angular.element(ripple).remove(), ripple = $document[0].createElement("span"), ripple.className = buttonConfig.classes.ripple, ripple.style.height = ripple.style.width = Math.max(rect.width, rect.height) + "px", iElement.append(ripple), left = posX - rect.left - ripple.offsetWidth / 2 - bodyElement[0].scrollLeft, top = posY - rect.top - ripple.offsetHeight / 2 - bodyElement[0].scrollTop, ripple.style.left = left + "px", ripple.style.top = top + "px"
//                     }

//                     function pressButton(event) {
//                         makeRipple(event.pageX, event.pageY), iElement.addClass(buttonConfig.classes.isPressedState), bodyElement.bind(releaseEvent, releaseButton)
//                     }

//                     function releaseButton(event) {
//                         iElement.removeClass(buttonConfig.classes.isPressedState), bodyElement.unbind(releaseEvent, releaseButton)
//                     }
//                     var isTouch = !("undefined" == typeof $document[0].documentElement.ontouchstart),
//                         pressEvent = isTouch ? "touchstart" : "mousedown",
//                         releaseEvent = isTouch ? "touchend" : "mouseup",
//                         bodyElement = angular.element($document[0].body);
//                     iElement.bind(pressEvent, pressButton)
//                 }
//             }
//         }
//         angular.module("vButton.config", []).constant("buttonConfig", {
//             busyLabel: "Loading",
//             classes: {
//                 ripple: "Ripple",
//                 isBusyState: "is-busy",
//                 isPressedState: "is-pressed"
//             }
//         }), angular.module("vButton.directives", []), angular.module("vButton", ["vButton.config", "vButton.directives"]), angular.module("vButton.directives").directive("vBusy", vBusyDirective), vBusyDirective.$inject = ["$document", "buttonConfig"], angular.module("vButton.directives").directive("vPressable", vPressableDirective), vPressableDirective.$inject = ["$document", "buttonConfig"]
//     }(angular);
// //# sourceMappingURL=vendor.js.map
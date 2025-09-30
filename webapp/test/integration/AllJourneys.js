/* global QUnit*/

sap.ui.define([
	"sap/ui/test/Opa5",
	"zmosqueimg/lm/test/integration/pages/Common",
	"sap/ui/test/opaQunit",
	"zmosqueimg/lm/test/integration/pages/mosqueimages",
	"zmosqueimg/lm/test/integration/navigationJourney"
], function (Opa5, Common) {
	"use strict";
	Opa5.extendConfig({
		arrangements: new Common(),
		viewNamespace: "zmosqueimg.lm.view.",
		autoWait: true
	});
});
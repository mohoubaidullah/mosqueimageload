var zmsg = " ";
sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/Fragment",
	"sap/ui/model/Filter",
	'sap/m/MessagePopover',
	'sap/m/MessageBox',
	'sap/m/MessagePopoverItem',
	"sap/ui/model/FilterOperator",
	"sap/m/MessageToast",
	'sap/ui/model/SimpleType',
	'sap/ui/model/ValidateException'
], function (Controller, Fragment, Filter, MessagePopover, MessageBox, MessagePopoverItem, FilterOperator, MessageToast, SimpleType, ValidateException) {
	"use strict";

	return Controller.extend("zmosqueimg.lm.controller.mosqueimages", {
		onInit: function () {

		},
		handleUploadFiles: function (oEvent) {
			debugger;
			var oFileUploader = " ";
			if (this.getView().byId("idOrder").getValue() !== "") {
				oFileUploader = this.getView().byId("idfileUploaderMos");
				var domRef = oFileUploader.getFocusDomRef();
				var file = domRef.files[0];
				if (domRef.files.length !== 0) {
					var that = this;
					this.filenameLicense = file.name;
					this.filetypeLicense = file.type;
					this.getView().byId("idfileUploaderMos").setValueState(sap.ui.core.ValueState.None);
					var reader = new FileReader();

					reader.onload = function (e) {
						debugger;
						//	var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
						//		"");
						var vContent = e.currentTarget.result.replace("data:" + that.filetypeLicense + ";base64,", "");
						//that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "SHOPLICENSE");
						var oDataModel = that.getView().getModel();
						var payLoad = {
							"Zorderid": that.getView().byId("idOrder").getValue(),
							"Ztype": "1",
							//"Content": btoa(vContent),
							"Content": vContent,
							"Filename": that.filenameLicense,
							"Filetype": that.filetypeLicense

						};
						oDataModel.create("/proofofdeliverySet", payLoad, {
							success: function (oEvent) {
								sap.m.MessageToast.show("Success");
							},
							error: function (oError) {
								sap.m.MessageToast.show("error");
							}
						});
					};
					//file reader will start reading
					reader.readAsDataURL(file);
				}
				
				//image2
				oFileUploader = this.getView().byId("idfileUploaderSKU");
				//if (oFileUploader !== "") {
				var domRef = oFileUploader.getFocusDomRef();
				var file = domRef.files[0];
				if (domRef.files.length !== 0) {
					var that = this;
					this.filenameGuarantee = file.name;
					this.filetypeGuarantee = file.type;
					this.getView().byId("idfileUploaderSKU").setValueState(sap.ui.core.ValueState.None);
					var reader = new FileReader();

					reader.onload = function (e) {
						debugger;
						//var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
						//	"");
						var vContent = e.currentTarget.result.replace("data:" + that.filetypeGuarantee + ";base64,", "");
						//	that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "GUARANTEE");
						var oDataModel = that.getView().getModel();
						var payLoad = {
							"Zorderid": that.getView().byId("idOrder").getValue(),
							"Ztype": "2",
							//"Content": btoa(vContent),
							"Content": vContent,
							"Filename": that.filenameGuarantee,
							"Filetype": that.filetypeGuarantee

						};
						oDataModel.create("/proofofdeliverySet", payLoad, {
							success: function (oEvent) {
								sap.m.MessageToast.show("Success");
							},
							error: function (oError) {
								sap.m.MessageToast.show("error");
							}
						});
					};
					//file reader will start reading
					reader.readAsDataURL(file);
				}
				
			} else {
				zmsg = "Temporary customer ID not created !";
				sap.m.MessageBox.alert(
					zmsg, {
						onClose: function (oAction) {
							//	window.print();

						}
					});
			}
		}
	});
});
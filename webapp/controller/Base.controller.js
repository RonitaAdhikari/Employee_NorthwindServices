sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function(Controller, MessageToast, MessageBox) {
    "use strict";
 
    return Controller.extend("project2.controller.Base", {
        getRouter: function() {
            return this.getOwnerComponent().getRouter();
        },
 
        getModel: function(sName) {
            return this.getView().getModel(sName);
        },
 
        setModel: function(oModel, sName) {
            return this.getView().setModel(oModel, sName);
        },
 
        showToast: function(sMsg) {
            MessageToast.show(sMsg);
        },
 
        showError: function(sMsg) {
            MessageBox.error(sMsg);
        }
    });
});
 
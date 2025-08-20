sap.ui.define([
    "project2/controller/Base.controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/Label",
    "sap/m/Input",
    "sap/m/VBox"
], function(BaseController, JSONModel, Dialog, Button, Label, Input, VBox) {
    "use strict";
 
    return BaseController.extend("project2.controller.EmployeeView", {
 
        onInit: function() {
            this.getView().setModel(this.getOwnerComponent().getModel());
        },
 
        // ========================
        // CREATE EMPLOYEE DIALOG
        // ========================
        onOpenCreateDialog: function() {
            let oView = this.getView();
 
            if (!this._oCreateDialog) {
                this._oCreateDialog = new Dialog({
                    title: "Create Employee",
                    content: new VBox ({
                        items: [
                            new Label({ text: "First Name" }),
                            new Input({ id: oView.createId("createFirstName") }),
                            new Label({ text: "Last Name" }),
                            new Input({ id: oView.createId("createLastName") }),
                            new Label({ text: "Title" }),
                            new Input({ id: oView.createId("createTitle") })
                        ]
                    }),
                    beginButton: new Button({
                        text: "Create",
                        press: function() {
                            this.onCreateSubmit();
                        }.bind(this)
                    }),
                    endButton: new Button({
                        text: "Cancel",
                        press: function() {
                            this._oCreateDialog.close();
                        }.bind(this)
                    })
                });
                oView.addDependent(this._oCreateDialog);
            }
            this._oCreateDialog.open();
        },
 
        onCreateSubmit: function() {
            let oModel = this.getModel();
            let oView = this.getView();
 
            let oData = {
                FirstName: oView.byId("createFirstName").getValue(),
                LastName: oView.byId("createLastName").getValue(),
                Title: oView.byId("createTitle").getValue()
            };
 
            new Promise((resolve, reject) => {
                oModel.create("/Employees", oData, {
                    success: resolve,
                    error: reject
                });
            }).then(() => {
                this.showToast("Employee created successfully!");
                oModel.refresh(true);
                this._oCreateDialog.close();
            }).catch(() => {
                this.showError("Error creating employee!");
            });
        },
 
        // ========================
        // EDIT EMPLOYEE DIALOG
        // ========================
        onOpenEditDialog: function(oEvent) {
            let oView = this.getView();
            let oItem = oEvent.getSource().getParent().getParent();
            let oContext = oItem.getBindingContext();
 
            if (!this._oEditDialog) {
                this._oEditDialog = new Dialog({
                    title: "Edit Employee",
                    content: new VBox({
                        items: [
                            new Label({ text: "First Name" }),
                            new Input({ id: oView.createId("editFirstName") }),
                            new Label({ text: "Last Name" }),
                            new Input({ id: oView.createId("editLastName") }),
                            new Label({ text: "Title" }),
                            new Input({ id: oView.createId("editTitle") })
                        ]
                    }),
                    beginButton: new Button({
                        text: "Save",
                        press: function() {
                            this.onEditSubmit();
                        }.bind(this)
                    }),
                    endButton: new Button({
                        text: "Cancel",
                        press: function() {
                            this._oEditDialog.close();
                        }.bind(this)
                    })
                });
                oView.addDependent(this._oEditDialog);
            }
 
            // prefill data
            this._editPath = oContext.getPath();
            let oData = oContext.getObject();
            oView.byId("editFirstName").setValue(oData.FirstName);
            oView.byId("editLastName").setValue(oData.LastName);
            oView.byId("editTitle").setValue(oData.Title);
 
            this._oEditDialog.open();
        },
 
        onEditSubmit: function() {
            let oModel = this.getModel();
            let oView = this.getView();
 
            let oData = {
                FirstName: oView.byId("editFirstName").getValue(),
                LastName: oView.byId("editLastName").getValue(),
                Title: oView.byId("editTitle").getValue()
            };
 
            new Promise((resolve, reject) => {
                oModel.update(this._editPath, oData, {
                    success: resolve,
                    error: reject
                });
            }).then(() => {
                this.showToast("Employee updated successfully!");
                oModel.refresh(true);
                this._oEditDialog.close();
            }).catch(() => {
                this.showError("Error updating employee!");
            });
        },
 
        // DELETE
        onDeletePress: function(oEvent) {
            let oItem = oEvent.getSource().getParent().getParent();
            let sPath = oItem.getBindingContext().getPath();
 
            new Promise((resolve, reject) => {
                this.getModel().remove(sPath, {
                    success: resolve,
                    error: reject
                });
            }).then(() => {
                this.showToast("Employee deleted successfully!");
            }).catch(() => {
                this.showError("Error deleting employee!");
            });
        },
 
        // BATCH READ
        onBatchRead: function() {
            let oModel = this.getModel();
            oModel.setUseBatch(true);
 
oModel.read("/Employees", { groupId: "batchGroup" });
 
            oModel.submitChanges({
                groupId: "batchGroup",
                success: () => {
                    this.showToast("Batch read successful!");
                },
                error: () => {
                    this.showError("Batch read failed!");
                }
            });
        },
 
        // BATCH CREATE
        onBatchCreate: function() {
            let oModel = this.getModel();
            oModel.setUseBatch(true);
 
            let newEmployees = [
                { FirstName: "Batch1", LastName: "User", Title: "Developer" },
                { FirstName: "Batch2", LastName: "User", Title: "Manager" }
            ];
 
            newEmployees.forEach(emp => {
                oModel.create("/Employees", emp, { groupId: "batchGroup" });
            });
 
            oModel.submitChanges({
                groupId: "batchGroup",
                success: () => {
                    this.showToast("Batch create successful!");
                    oModel.refresh(true);
                },
                error: () => {
                    this.showError("Batch create failed!");
                }
            });
        },
        onNavToBatch: function () {
        var oRouter = this.getOwnerComponent().getRouter();
        oRouter.navTo("BatchOperations");
}
    });
});
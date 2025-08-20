sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/export/Spreadsheet",
    "sap/ui/model/json/JSONModel",
    "sap/m/Dialog",
    "sap/m/Input",
    "sap/m/Label",
    "sap/m/Button",
    "sap/m/VBox"
], function (Controller, MessageToast, Spreadsheet, JSONModel, Dialog, Input, Label, Button, VBox) {
    "use strict";
 
    return Controller.extend("project2.controller.BatchOperations", {
 
        onInit: function () {
            // Initialize batch list model
            var oModel = new JSONModel([]);
            this.getView().setModel(oModel, "batchModel");
        },
 
        // 🔹 Batch Read (Fetch Employees from Northwind)
        onReadBatch: function () {
            var oModel = this.getView().getModel(); // Northwind ODataModel
            var that = this;
 
            oModel.read("/Employees", {
                success: function (oData) {
                    MessageToast.show("Fetched " + oData.results.length + " employees");
                    var batchData = oData.results.map(function (emp) {
                        return {
                            BatchID: emp.EmployeeID,
                            Name: emp.FirstName + " " + emp.LastName,
                            Status: emp.Title
                        };
                    });
                    that.getView().getModel("batchModel").setData(batchData);
                },
                error: function (oError) {
                    MessageToast.show("Error fetching employees");
                    console.error(oError);
                }
            });
        },
 
        // 🔹 Open Dialog for Batch Create
        onCreateBatch: function () {
            var that = this;
            if (!this._oDialog) {
                this._oDialog = new Dialog({
                    title: "Create Batches",
                    content: [
                        new Label({ text: "How many batches you want to create?" }),
                        new Input("batchCountInput", { type: "Number", placeholder: "Enter number" })
                    ],
                    beginButton: new Button({
                        text: "Next",
                        press: function () {
                            var count = parseInt(sap.ui.getCore().byId("batchCountInput").getValue());
                            if (isNaN(count) || count <= 0) {
                                MessageToast.show("Please enter a valid number");
                                return;
                            }
                            that._oDialog.close();
                            that._openBatchEntryDialog(count);
                        }
                    }),
                    endButton: new Button({
                        text: "Cancel",
                        press: function () {
                            that._oDialog.close();
                        }
                    })
                });
            }
            this._oDialog.open();
        },
 
        // 🔹 Second dialog to enter batch details
        _openBatchEntryDialog: function (count) {
    var that = this;
    var vbox = new VBox();
    var inputs = []; // store references
 
    for (var i = 0; i < count; i++) {
        var oIdInput = new Input();
        var oNameInput = new Input();
        var oStatusInput = new Input();
 
        vbox.addItem(new Label({ text: "Employee " + (i + 1) + " ID:" }));
        vbox.addItem(oIdInput);
 
        vbox.addItem(new Label({ text: "Employee " + (i + 1) + " Name:" }));
        vbox.addItem(oNameInput);
 
        vbox.addItem(new Label({ text: "" + (i + 1) + " Title:" }));
        vbox.addItem(oStatusInput);
 
        inputs.push({ id: oIdInput, name: oNameInput, status: oStatusInput });
    }
 
    var dialog = new Dialog({
        title: "Enter Batch Details",
        content: [vbox],
        beginButton: new Button({
            text: "Submit",
            press: function () {
                var data = that.getView().getModel("batchModel").getData();
 
                inputs.forEach(function (inp) {
                    data.push({
                        BatchID: inp.id.getValue(),
                        Name: inp.name.getValue(),
                        Status: inp.status.getValue()
                    });
                });
 
                that.getView().getModel("batchModel").setData(data);
                dialog.close();
                MessageToast.show("Batches created successfully");
            }
        }),
        endButton: new Button({
            text: "Cancel",
            press: function () { dialog.close(); }
        })
    });
 
    dialog.open();
}
 ,
 
        // 🔹 Export to Excel (simple JSON export demo)
        onExportBatch: function () {
    var aData = this.getView().getModel("batchModel").getData();
 
    if (!aData.length) {
        MessageToast.show("No batch data to export");
        return;
    }
 
    // Define columns
    var aCols = [
        { label: "Employee ID", property: "BatchID", type: "string" },
        { label: "Full Name", property: "Name", type: "string" },
        { label: "Title", property: "Status", type: "string" }
    ];
 
    var oSettings = {
        workbook: { columns: aCols },
        dataSource: aData,
        fileName: "BatchData.xlsx"
    };
 
    var oSheet = new Spreadsheet(oSettings);
    oSheet.build()
        .then(function() {
            MessageToast.show("Excel file created successfully");
        })
        .catch(function(err) {
            console.error("Export error:", err);
            MessageToast.show("Error exporting to Excel");
        });
}
 
 
    });
});
 
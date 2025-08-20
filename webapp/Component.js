sap.ui.define([
    "sap/ui/core/UIComponent",
    "project2/model/models"
], (UIComponent, models) => {
    "use strict";

    return UIComponent.extend("project2.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }

       
    });
});

// sap.ui.define([
//     "sap/ui/core/UIComponent",
//     "sap/ui/core/util/MockServer",
//     "sap/ui/model/odata/v2/ODataModel"
// ], function (UIComponent, MockServer, ODataModel) {
//     "use strict";
 
//     return UIComponent.extend("project2.Component", {
//         metadata: {
//             manifest: "json"
//         },
 
//         init: function () {
//             // Initialize the mock server
//             var oMockServer = new MockServer({
//                 rootUri: "/V2/Northwind/Northwind.svc/"
//             });
 
//             // Path to metadata + mockdata
//             var sPath = sap.ui.require.toUrl("project2/localService");
 
//             oMockServer.simulate(sPath + "/metadata.xml", {
//                 sMockdataBaseUrl: sPath + "/mockdata",
//                 bGenerateMissingMockData: true
//             });
 
//             oMockServer.start();
 
//             // Set model against mock server
//             var oModel = new ODataModel("/V2/Northwind/Northwind.svc/");
//             this.setModel(oModel);
 
//             UIComponent.prototype.init.apply(this, arguments);
//         }
//     });
// });
 
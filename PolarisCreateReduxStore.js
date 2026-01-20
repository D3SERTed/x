__d("PolarisCreateReduxStore", ["PolarisConfig", "PolarisConsumerReduxStore", "PolarisUserActionLoadViewerData"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("PolarisConsumerReduxStore").createConsumerStore(),
            t = o("PolarisConfig").getViewerData_DO_NOT_USE();
        return t && e.dispatch(o("PolarisUserActionLoadViewerData").loadViewerData(t)), e
    }
    l.createReduxStore = e
}), 98)
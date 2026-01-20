__d("PolarisCAAmWebExperimentReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        debugGroup: -1
    };

    function l(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "CAA_MWEB_IN_EXPERIMENT_INFO_RECEIVED":
                return babelHelpers.extends({}, t, {
                    debugGroup: n.debugGroup
                });
            default:
                return t
        }
    }
    i.INITIAL_STATE = e, i.CAAmWebExperimentReducer = l
}), 66)
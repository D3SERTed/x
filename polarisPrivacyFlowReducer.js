__d("polarisPrivacyFlowReducer", ["PolarisConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        visible: !1
    };

    function s(e, t) {
        e === void 0 && (e = null);
        var n = e;
        switch (n == null && (n = {
                visible: o("PolarisConfig").shouldUsePrivacyFlowTrigger()
            }), t.type) {
            case "PRIVACY_FLOW_END_OF_FLOW":
                return babelHelpers.extends({}, n, {
                    visible: !1
                });
            default:
                return n
        }
    }

    function u(e) {
        var t;
        return ((t = e.privacyFlow) == null ? void 0 : t.visible) === !0
    }
    l.INITIAL_STATE = e, l.privacyFlowReducer = s, l.isPrivacyFlowVisible = u
}), 98)
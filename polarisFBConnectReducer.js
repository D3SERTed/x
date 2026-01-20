__d("polarisFBConnectReducer", ["invariant", "PolarisFBConnectStatus"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        initialized: !1
    };

    function u(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "FB_CONNECT_INITIALIZED":
                return !t.initialized || s(0, 51353), {
                    initialized: !0,
                    status: n.eligible ? void 0 : o("PolarisFBConnectStatus").STATUS.ineligible
                };
            case "FB_CONNECT_STATUS_RECEIVED":
                return babelHelpers.extends({}, t, {
                    authResponse: n.authResponse,
                    status: n.status
                });
            case "FB_LINK_INFO_RECEIVED":
                return babelHelpers.extends({}, t, {
                    igLinked: !!n.igProfile,
                    igProfile: n.igProfile,
                    igProfiles: n.igProfiles,
                    igSSODisabled: n.igSSODisabled
                });
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.fbConnectReducer = u
}), 98)
__d("polarisCookieModalReducer", ["PolarisCookies"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        savePending: !1,
        visible: !1,
        xsTrackingConsented: !1
    };

    function s(e, t) {
        e === void 0 && (e = null);
        var n = e;
        switch (n == null && (n = {
                savePending: !1,
                visible: o("PolarisCookies").needsToConfirmCookies(),
                xsTrackingConsented: null
            }), t.type) {
            case "COOKIE_MODAL_SAVE_PENDING":
                return babelHelpers.extends({}, n, {
                    savePending: !0,
                    xsTrackingConsented: !1
                });
            case "COOKIE_MODAL_SAVE_FAILED":
                return babelHelpers.extends({}, n, {
                    savePending: !1,
                    xsTrackingConsented: !1
                });
            case "COOKIE_MODAL_DISMISS":
                return babelHelpers.extends({}, n, {
                    savePending: !1,
                    visible: !1,
                    xsTrackingConsented: !1
                });
            default:
                return n
        }
    }

    function u(e) {
        var t;
        return ((t = e.cookieModal) == null ? void 0 : t.visible) === !0
    }
    l.INITIAL_STATE = e, l.cookieModalReducer = s, l.isUserConsentModalVisible = u
}), 98)
__d("sdk.AuthState", ["sdk.AuthUtils"], function(l, s, n, r, o, a, i) {
    "use strict";
    var e = t();

    function t() {
        var e = {
            igAuthResponse: null,
            fbAuthResponse: null,
            fbLoginStatus: null,
            igLoginStatus: null
        };
        return {
            currentAuthResponse: null,
            shouldSecondLoginRequestTimeOut: !1,
            mixedAuthState: e,
            loadState: null,
            timer: null,
            currentTimeOut: r("sdk.AuthUtils").AuthConstants.CONNECTED_REVALIDATE_PERIOD
        }
    }

    function l() {
        return c("Object", "assign", !1, t(), e)
    }

    function s(n) {
        e = c("Object", "assign", !1, t(), e, n)
    }
    n = {
        getState: l,
        setState: s
    }, o = n, i.default = o
}, 98)
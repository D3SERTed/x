__d("polarisIsLoginRedirectLoop", ["FBLogger", "InstagramODS"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e.indexOf("/accounts/login/?next=/accounts/login/") !== -1 || e.indexOf("/accounts/login/?next=%2Faccounts%2Flogin%2F") !== -1 ? (r("FBLogger")("ig_web").mustfix("Login redirect loop"), r("InstagramODS").incr("web.login.redirect_loop"), !0) : !1
    }
    l.default = e
}), 98)
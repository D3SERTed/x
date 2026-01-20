__d("PolarisAPISetPrivateAccount", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r) {
        var a = {
            is_private: e
        };
        return t === !0 && (a.bypass_rate_limit_dialog = "1"), n === !0 && (a.privacy_nux_action = !0), r === !0 && (a.using_confirmation_dialog = !0), o("PolarisInstapi").apiPost("/api/v1/web/accounts/set_private/", {
            body: a
        }).then(function(e) {
            return babelHelpers.extends({}, e.data, {
                status: e.status
            })
        })
    }
    l.setPrivateAccount = e
}), 98)
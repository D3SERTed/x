__d("FXAuthenticationLogger", ["FxAuthenticationFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.event,
            n = e.target_account_id,
            o = n === void 0 ? null : n,
            a = e.target_account_type,
            i = a === void 0 ? null : a,
            l = {
                fx_auth_event: t,
                target_account_id: o,
                target_account_type: i
            };
        r("FxAuthenticationFalcoEvent").log(function() {
            return l
        })
    }
    l.logEvent = e
}), 98)
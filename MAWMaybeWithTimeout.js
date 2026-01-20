__d("MAWMaybeWithTimeout", ["MAWODSProxy", "WAOdsEnums", "WAPromiseDelays"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return !0
    }

    function s(t, n, r, a) {
        return e() ? o("WAPromiseDelays").withTimeout(t.then(function(e) {
            return o("MAWODSProxy").odsBumpEntityKey({
                entity: o("WAOdsEnums").Entity.MAW_NON_TIMEOUT,
                key: a != null ? a : "unknown"
            }), e
        }), n, function() {
            return o("MAWODSProxy").odsBumpEntityKey({
                entity: o("WAOdsEnums").Entity.MAW_TIMEOUT,
                key: a != null ? a : "unknown"
            }), r()
        }) : t
    }
    l.maybeWithTimeout = s
}), 98)
__d("PolarisFBConnectStatus", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        admin: "ig_admin",
        connected: "connected",
        ineligible: "ig_ineligible",
        notAuthorized: "not_authorized",
        timeout: "ig_timeout",
        unknown: "unknown"
    };

    function l(t) {
        return t === e.unknown ? "logged_out" : t === e.connected ? "authorized" : t === e.notAuthorized ? "not_authorized" : null
    }
    i.STATUS = e, i.getFBConnectStatusMapping = l
}), 66)
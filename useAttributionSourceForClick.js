__d("useAttributionSourceForClick", ["XCometPrivacySandboxRegisterSourceControllerRouteBuilder"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = {};
        if (e != null && e.length > 0) n.eid = e;
        else if (t != null && t.length > 0) n.xt = t;
        else return null;
        var o = r("XCometPrivacySandboxRegisterSourceControllerRouteBuilder").buildUri(n);
        return o.toString()
    }
    l.default = e
}), 98)
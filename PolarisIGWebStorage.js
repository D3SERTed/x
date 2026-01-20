__d("PolarisIGWebStorage", ["invariant", "ExecutionEnvironment", "PolarisWebStorage"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = "ig_ca_ack";

    function c(t) {
        return (e || (e = r("ExecutionEnvironment"))).canUseDOM ? t == null ? r("PolarisWebStorage").getSessionStorage() : r("PolarisWebStorage").getLocalStorage() : null
    }

    function d(e, t) {
        var n = [u, e];
        return t != null && n.push(t), n.join("_")
    }

    function m(e, t) {
        var n = c(t);
        n || s(0, 50417);
        var r = d(e, t);
        n.setItem(r, "")
    }

    function p(e, t) {
        var n = c(t),
            r = d(e, t);
        n != null && n.removeItem(r)
    }

    function _(e, t) {
        var n = c(t),
            r = d(e, t);
        return n != null && n.getItem(r) != null
    }
    l.getStorageForUser = c, l.acknowledgeContentAdvisory = m, l.removeContentAdvisory = p, l.isContentAdvisoryAcknowledged = _
}), 98)
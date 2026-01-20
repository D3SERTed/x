__d("PolarisExternalShareSession", ["PolarisWebStorage", "WebSession"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "igshid_single_session",
        s = "igshid_session",
        u = "igshid_share_info";

    function c() {
        var t = o("WebSession").getSessionId();
        t != null && d(s, t);
        var n = o("WebSession").getId();
        n != null && d(e, n)
    }

    function d(e, t) {
        var n = r("PolarisWebStorage").getLocalStorage();
        n != null && r("PolarisWebStorage").setItemGuarded(n, e, t)
    }

    function m() {
        var e, t = o("WebSession").getSessionId(),
            n = (e = r("PolarisWebStorage").getLocalStorage()) == null ? void 0 : e.getItem(s);
        return t === n
    }

    function p() {
        var t, n = o("WebSession").getId(),
            a = (t = r("PolarisWebStorage").getLocalStorage()) == null ? void 0 : t.getItem(e);
        return n === a
    }

    function _(e) {
        var t = r("PolarisWebStorage").getSessionStorage();
        t != null && r("PolarisWebStorage").setItemGuarded(t, u, JSON.stringify(e))
    }

    function f() {
        var e, t = (e = r("PolarisWebStorage").getSessionStorage()) == null ? void 0 : e.getItem(u);
        if (t == null) return null;
        try {
            return JSON.parse(t)
        } catch (e) {
            return null
        }
    }
    l.setCurrentSessionAsExternalShare = c, l.isExternalShareSession = m, l.isSingleExternalShareSession = p, l.setExternalSharerInformation = _, l.getExternalSharerInformation = f
}), 98)
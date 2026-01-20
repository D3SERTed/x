__d("PolarisStarterPackSession", ["PolarisWebStorage"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "igspid",
        s = "igspname",
        u = "igspcpparray",
        c = "igspcuids",
        d = "igspshortcode";

    function m(t) {
        var n = r("PolarisWebStorage").getSessionStorage();
        n != null && (t != null ? r("PolarisWebStorage").setItemGuarded(n, e, t) : n.removeItem(e))
    }

    function p(e) {
        var t = r("PolarisWebStorage").getSessionStorage();
        t != null && (e != null ? r("PolarisWebStorage").setItemGuarded(t, s, e) : t.removeItem(s))
    }

    function _(e) {
        var t = r("PolarisWebStorage").getSessionStorage();
        t != null && (e != null ? r("PolarisWebStorage").setItemGuarded(t, u, JSON.stringify(e)) : t.removeItem(u))
    }

    function f(e) {
        var t = r("PolarisWebStorage").getSessionStorage();
        t != null && (e != null ? r("PolarisWebStorage").setItemGuarded(t, c, JSON.stringify(e)) : t.removeItem(c))
    }

    function g(e) {
        var t = r("PolarisWebStorage").getSessionStorage();
        t != null && (e != null ? r("PolarisWebStorage").setItemGuarded(t, d, e) : t.removeItem(d))
    }

    function h() {
        var t = r("PolarisWebStorage").getSessionStorage();
        return t != null ? t.getItem(e) : null
    }

    function y() {
        var e = r("PolarisWebStorage").getSessionStorage();
        return e != null ? e.getItem(s) : null
    }

    function C() {
        var e = r("PolarisWebStorage").getSessionStorage();
        if (e != null) {
            var t = e.getItem(u);
            if (t != null) return JSON.parse(t)
        }
        return null
    }

    function b() {
        var e = r("PolarisWebStorage").getSessionStorage();
        if (e != null) {
            var t = e.getItem(c);
            if (t != null) return JSON.parse(t)
        }
        return null
    }

    function v() {
        var e = r("PolarisWebStorage").getSessionStorage();
        return e != null ? e.getItem(d) : null
    }

    function S() {
        var t = r("PolarisWebStorage").getSessionStorage();
        t != null && (t.removeItem(e), t.removeItem(s), t.removeItem(u), t.removeItem(c), t.removeItem(d))
    }
    l.setStarterPackIdInSession = m, l.setStarterPackNameInSession = p, l.setStarterPackCreatorsProfilePicArrayInSession = _, l.setStarterPackCreatorsUserIdsInSession = f, l.setStarterPackShortcodeInSession = g, l.getStarterPackIdFromSession = h, l.getStarterPackNameFromSession = y, l.getStarterPackCreatorsProfilePicArrayFromSession = C, l.getStarterPackCreatorsUserIdsFromSession = b, l.getStarterPackShortcodeFromSession = v, l.clearStarterPackSession = S
}), 98)
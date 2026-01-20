__d("PolarisNavigationReferrerUrlSession", ["PolarisWebStorage", "useCometRouterState"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "ig_lox_referrer_url";

    function s(e) {
        return ["postPage", "profilePage"].includes(e)
    }

    function u(e, t) {
        var n;
        if (e != null) {
            var r = e == null || (n = e.main) == null ? void 0 : n.route,
                o = r == null ? void 0 : r.url;
            o != null && s(t) && d(t === "reelsTab" ? {
                pageID: t,
                url: window.location.pathname
            } : {
                pageID: t,
                url: o
            })
        }
    }

    function c(e) {
        var t, n, o = r("useCometRouterState")(),
            a = o == null || (t = o.main) == null ? void 0 : t.referrer,
            i = a == null ? void 0 : a.url,
            l = a == null ? void 0 : a.navigationType,
            u = a == null || (n = a.tracePolicy) == null ? void 0 : n.split("polaris.")[1];
        i != null && u != null && l === "navigation" && s(u) && e == null && d({
            pageID: u,
            url: i
        })
    }

    function d(t) {
        var n = r("PolarisWebStorage").getSessionStorage();
        n != null && r("PolarisWebStorage").setItemGuarded(n, e, JSON.stringify(t))
    }

    function m() {
        var t;
        (t = r("PolarisWebStorage").getSessionStorage()) == null || t.removeItem(e)
    }

    function p(t) {
        var n;
        t === void 0 && (t = !1);
        var o = (n = r("PolarisWebStorage").getSessionStorage()) == null ? void 0 : n.getItem(e);
        if (o == null) return null;
        try {
            return t && m(), JSON.parse(o)
        } catch (e) {
            return null
        }
    }
    l.setCurrentUrlInformation = u, l.useSetReferrerUrlInformation = c, l.removeReferrerUrl = m, l.getReferrerUrl = p
}), 98)
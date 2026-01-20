__d("PolarisNavigationUtils", ["InstagramQueryParamsHelper", "PolarisIsLoggedIn", "PolarisLinkshimURI", "PolarisOpenExternalLinkLogger", "URI", "browserHistory_DO_NOT_USE", "polarisIsInternalURIString", "polarisIsLoginRedirectLoop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = ["instagram.com", "facebook.com", "meta.com", "threads.com", "threads.net"],
        u = "fb",
        c = "instagram",
        d = "iglite",
        m = "intent",
        p = "fb-messenger",
        _ = "oculus",
        f = "mwa",
        g = "meta-ai",
        h = "whatsapp",
        y = "accountscenter",
        C = "ms-windows-store",
        b = "barcelona",
        v = "/";

    function S(e) {
        var t = e.toLowerCase();
        return t === "engineering.instagram.com" ? !1 : s.some(function(e) {
            return e === t || t.endsWith("." + e)
        })
    }

    function R(e) {
        return e.startsWith("www.") && e.endsWith(".instagram.com")
    }

    function L(e, t) {
        return t === "tel" || t === "sms" || t === c || t === d || t === u || t === p || t === h || t === _ || t === f || t === g || t === y || t === b || t === m && S(e) || t === C
    }

    function E(t) {
        var n;
        try {
            n = new(e || (e = r("URI")))(t)
        } catch (e) {
            return null
        }
        if (n.getProtocol() !== "blob" && n.getProtocol() !== "file" && n.getDomain() === "") {
            var o = new(e || (e = r("URI")))(window.location.href);
            n.setDomain(o.getDomain()), n.setPort(o.getPort()), n.setProtocol(o.getProtocol())
        }
        return n
    }

    function k(e) {
        var t = E(e);
        if (t != null) {
            var n = t.getDomain().toLowerCase(),
                r = t.getProtocol().toLowerCase();
            if (L(n, r)) {
                window.location.href = t.toString();
                return
            }
            if (!S(n)) {
                T(t.toString(), "_blank");
                return
            }
            if (!R(n)) {
                I(t.toString());
                return
            }
            var a = t.getQueryString(),
                i = t.getPath() + (a.length > 0 ? "?" + a : "");
            o("browserHistory_DO_NOT_USE").browserHistory.push(i)
        }
    }

    function I(e, t) {
        var n = t || {},
            r = n.openInNewTab,
            o = r === void 0 ? !1 : r,
            a = n.replace,
            i = a === void 0 ? !1 : a,
            l = E(e);
        if (l != null) {
            var s = l.getDomain().toLowerCase(),
                u = l.getProtocol().toLowerCase();
            if (L(s, u)) {
                window.location.href = l.toString();
                return
            }
            if (!S(s)) {
                T(l.toString(), "_blank");
                return
            }
            if (o) {
                window.open(l.toString());
                return
            }
            window.location.href === l.toString() ? window.location.reload() : i ? window.location.replace(l.toString()) : window.location.href = l.toString()
        }
    }

    function T(e, t, n, r, a) {
        t === void 0 && (t = "_blank"), n === void 0 && (n = null), r === void 0 && (r = null), a === void 0 && (a = null);
        var i = o("PolarisLinkshimURI").shouldSkipLinkShim(e),
            l = i ? e : "about:blank",
            s = window.open(l, t);
        return o("PolarisOpenExternalLinkLogger").logOpenExternalLink(e, n, r, a), i || o("PolarisLinkshimURI").asyncGet(e, function(e) {
            s.location = e
        }), s
    }

    function D(e) {
        var t;
        e === void 0 && (e = !1);
        var n = (t = o("InstagramQueryParamsHelper").getQueryParams(window.location.href)) == null ? void 0 : t.next,
            a = E(n);
        if (a == null) {
            x(v, e);
            return
        }
        var i = a.getDomain().toLowerCase(),
            l = a.getProtocol().toLowerCase();
        if (!r("polarisIsLoginRedirectLoop")(a.toString()) && !a.getIsGeneric() && (S(i) || L(i, l) || r("polarisIsInternalURIString")(a.toString()))) {
            x(a.toString(), e);
            return
        }
        x(v, e)
    }

    function x(t, n) {
        var a = new(e || (e = r("URI")))(t).getPath() === v;
        if (o("PolarisIsLoggedIn").isLoggedIn() && a && n) {
            o("browserHistory_DO_NOT_USE").browserHistory.location.search = "", k(t);
            return
        }
        I(t)
    }
    l.openURL = k, l.openURLWithFullPageReload = I, l.openExternalURL = T, l.redirectToNextParam = D
}), 98)
__d("polarisIsInternalURIString", ["IGServerUrls", "URI", "WebDriverConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = ["http", "https"];

    function u(t) {
        var n;
        try {
            n = new(e || (e = r("URI")))(t)
        } catch (e) {
            return !1
        }
        if (n.isEmpty()) return !1;
        if (!n.getDomain() && !n.getProtocol()) return !0;
        if (s.indexOf(n.getProtocol()) === -1) return !1;
        if (n.getDomain() === window.location.hostname) return !0;
        var a = new Set(["www.instagram.com", "i.instagram.com", "help.instagram.com", "about.instagram.com", "business.instagram.com", "auth.instagram.com", "accountscenter.instagram.com", "checkout.instagram.com", "wallets.instagram.com", "familycenter.instagram.com", "privacycenter.instagram.com", "privacycenter.alpha.instagram.com", "privacycenter.intern.instagram.com", "creatorsupport.instagram.com", "call.instagram.com", "aistudio.instagram.com", "imagine.instagram.com", "creators.instagram.com"]);
        return r("WebDriverConfig").isJestE2ETestRun && (a.add(new(e || (e = r("URI")))(o("IGServerUrls").API_INSTAGRAM_DO_NOT_USE_PERFORMANCE_HIT).getDomain()), a.add(new e(o("IGServerUrls").API_WWW_INSTAGRAM).getDomain())), !!a.has(n.getDomain())
    }
    l.default = u
}), 98)
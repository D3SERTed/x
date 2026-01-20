__d("PolarisSenderNameHelpers", ["PolarisIsLoggedIn", "PolarisUA", "gkx", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return o("PolarisIsLoggedIn").isLoggedIn() ? !1 : e === "postPage" ? o("PolarisUA").isDesktop() ? r("gkx")("16521") === !0 : !0 : e === "profilePage" ? o("PolarisUA").isDesktop() ? r("qex")._("103") === !0 : r("gkx")("13063") === !0 : !1
    }

    function s(e, t, n, r) {
        return e == null || e.fullName == null ? !1 : t === "postPage" && n === (e == null ? void 0 : e.sharedMediaId) || t === "profilePage" && (r == null ? void 0 : r.id) === (e == null ? void 0 : e.sharedMediaId)
    }
    l.shouldShowSenderName = e, l.isCurrentPageEligibleForSenderName = s
}), 98)
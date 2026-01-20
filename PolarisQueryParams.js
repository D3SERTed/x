__d("PolarisQueryParams", ["SaveProfileInBizDialogUtil", "URI", "isStringNullOrEmpty", "memoizeStringOnly"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("memoizeStringOnly")(function(t) {
        var n = new(e || (e = r("URI")))(t);
        return n.getQueryData()
    });

    function u(e) {
        return s(r("isStringNullOrEmpty")(e) ? window.location.href : e)
    }

    function c(e) {
        var t = typeof e != "string" ? JSON.stringify(e) : e;
        try {
            t = JSON.parse(t)
        } catch (e) {
            return !1
        }
        return typeof t == "object" && t !== null
    }

    function d(e) {
        var t = u(e).next;
        if (t == null) return {};
        var n = u(t).state;
        if (n == null || !c(n)) return {};
        try {
            return Object.fromEntries(new Map(Object.entries(JSON.parse(n))))
        } catch (e) {
            return {}
        }
    }
    var m = "__bp";

    function p(e) {
        var t = u(e);
        return m in t
    }
    var _ = "hrc";

    function f(e) {
        var t = u(e);
        return _ in t
    }
    var g = "disabled_upsell_banner";

    function h(e) {
        var t = u(e);
        return !1
    }
    var y = "force_authentication";

    function C(e) {
        var t = u(e);
        return y in t
    }
    var b = "enable_fb_login";

    function v(e) {
        var t = u(e);
        return b in t
    }
    var S = "no_signup";

    function R(e) {
        var t = u(e);
        return S in t
    }

    function L(e) {
        var t = d(e);
        return !!t.enable_signup_web
    }
    var E = "platform_app_id";

    function k(e) {
        var t = u(e);
        return E in t
    }
    var I = "fxcal",
        T = "deeplink_bizapp";

    function D(e) {
        var t = u(e);
        return t.next != null ? t.next.includes(I) : !1
    }

    function x(e) {
        var t = u(e);
        return t.next != null ? t.next.includes(T) : !1
    }

    function $(e) {
        var t = u(e);
        return t.next != null ? t.next.includes("boost_on_web_iap_pay_without_fees_on_web") : !1
    }

    function P(e) {
        var t = u(e);
        return t.next != null ? o("SaveProfileInBizDialogUtil").checkNextURIBizRelated(t.next) : !1
    }
    var N = "utm_source",
        M = "web_push_encrypted",
        w = "web_push";

    function A(e) {
        var t = u(e);
        return t[N] === M || t[N] === w
    }
    var F = "ndid";

    function O(e) {
        var t = u(e);
        return t[F]
    }
    var B = "should_refresh_fb_cookie";

    function W(e) {
        var t = u(e);
        return B in t
    }
    l.parseQueryParams = u, l.parseStateParams = d, l.BYPASS_QUERY_PARAM = m, l.hasBypassQueryParam = p, l.hasHsiteRedirectParam = f, l.hasBannerHiddenUrlParam = h, l.hasForceAuthenticationParam = C, l.hasEnableFBLoginParam = v, l.hasDisableSignupParam = R, l.hasEnableSignupWeb = L, l.isFromLoginForAPI = k, l.isFromFxcal = D, l.isFromBizappIGBoostMsite = x, l.isFromIGBoostSteering = $, l.isFromBusinessContext = P, l.isPushNotificationParam = A, l.getNdidParam = O, l.SHOULD_REFRESH_FB_COOKIE = B, l.getShouldRefreshFBCookie = W
}), 98)
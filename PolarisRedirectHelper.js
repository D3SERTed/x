__d("PolarisRedirectHelper", ["FBLogger", "PolarisCacheHelpers", "PolarisFBPixel", "PolarisIsLoggedIn", "PolarisLoginConstants", "PolarisNavigationUtils", "PolarisOneTapLogin", "PolarisQueryParams", "PolarisRoutes", "PolarisUA", "URI", "asyncToGeneratorRuntime", "isStringNullOrEmpty", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e) {
        return u.apply(this, arguments)
    }

    function u() {
        return u = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
            var n = t.split("#")[0],
                a = n === window.location.pathname + window.location.search,
                i = new(e || (e = r("URI")))(t),
                l = new e(window.location.href),
                s = l.getQueryData().hl;
            s && i.addQueryData("hl", s), o("PolarisIsLoggedIn").isLoggedIn() ? yield o("PolarisCacheHelpers").clearAllCaches(): a && window.location.reload(), o("PolarisNavigationUtils").openURLWithFullPageReload(i.toString())
        }), u.apply(this, arguments)
    }

    function c(e, t) {
        r("FBLogger")("ig_web").mustfix("redirectAfterLogin fallback.\n    Arguments: (" + e + ", " + String(t) + ")")
    }

    function d(e, t, n, a, i, l) {
        var u = n,
            d = o("PolarisOneTapLogin").doCAASpiDialogPreconditionsPass(!1),
            m = e;
        r("isStringNullOrEmpty")(a) || (m = m.concat(a + "/"), r("isStringNullOrEmpty")(i) || (m = m + "?dyi_job_id=" + encodeURIComponent(i), u = !1)), o("PolarisQueryParams").parseQueryParams().utm_campaign === "fb_bookmark_user_bypass" && m !== "/" && (c(m, t), m = "/");
        var p = m,
            _ = r("qex")._("1757") === !0 && o("PolarisUA").isDesktop();
        m === "/" && t ? p = "/#" + o("PolarisLoginConstants").REACTIVATED_FLAG : l === !0 ? p = o("PolarisRoutes").PROFILE_SELECTOR_PATH + "?next=" + encodeURIComponent(m) : u && o("PolarisOneTapLogin").isOneTapEnabled() && !_ && !d && (p = o("PolarisRoutes").ONE_TAP_AFTER_LOGIN_PATH + "?next=" + encodeURIComponent(m)), s(p)
    }

    function m(e, t, n) {
        var r = e;
        if (e === o("PolarisRoutes").FEED_PATH) {
            if (o("PolarisUA").isMobile()) {
                var a = t ? "#" + o("PolarisFBPixel").withFBFlag : "";
                r = "" + o("PolarisRoutes").REG_INTERSTITIAL_PATH + a
            }
            o("PolarisUA").isDesktop() && (r = r + "?nux=1")
        }
        n === !0 && (r = o("PolarisRoutes").ACCOUNT_PRIVACY + "?next=" + encodeURIComponent(r)), s(r)
    }

    function p(e) {
        var t = e.dyiJobID,
            n = e.nonce,
            a = e.oneTapPrompt,
            i = window.location.pathname,
            l = i;
        r("isStringNullOrEmpty")(n) || (l = l.concat(n + "/"), r("isStringNullOrEmpty")(t) || (l = l + "?dyi_job_id=" + encodeURIComponent(t))), a === !0 && (l = o("PolarisRoutes").ONE_TAP_AFTER_LOGIN_PATH + "?next=" + encodeURIComponent(l)), o("PolarisNavigationUtils").openURLWithFullPageReload(l)
    }
    l.redirectAfterLogin = d, l.redirectAfterSignup = m, l.reloadAfterLogin = p
}), 98)
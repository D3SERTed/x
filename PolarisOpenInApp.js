__d("PolarisOpenInApp", ["invariant", "CometEventListener", "FBLogger", "InstagramODS", "InstagramQueryParamsHelper", "PolarisConfig", "PolarisConfigConstants", "PolarisCookieAppOpenExposure", "PolarisIgLiteCarbonUpsellsUtils", "PolarisIsLoggedIn", "PolarisLinkBuilder", "PolarisLoggedInCtaLogger", "PolarisNavigationUtils", "PolarisQueryParams", "PolarisUA", "URI", "asyncToGeneratorRuntime", "getErrorSafe", "gkx", "isStringNullOrEmpty", "justknobx", "performance", "polarisAppendDeeplinkQueryParams", "polarisBuildIntent", "polarisGetAppPlatform", "polarisGetInstallAppHref", "promiseDone", "qex"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u;

    function c(e) {
        r("promiseDone")(m(e).then(function() {}))
    }

    function d(e) {
        var t = e.isInstagramLiteCarbon,
            n = e.utmCampaignDefault;
        if (g(e.isInstagramLiteCarbon, n, e.utmMedium) && (t = !0), o("PolarisUA").isMobile() && o("PolarisConfig").isLoggedOutUser() && e.skipOpenAppDeeplinkAttempt === !0) return t === !0 ? o("polarisGetInstallAppHref").getInstallIGLiteCarbonAppHref(n == null ? "instagramlitecarbon" : n) : o("polarisGetInstallAppHref").getInstallAppHref();
        if (o("PolarisUA").isMobile() && o("PolarisUA").isBrokenDeeplinkingInAppBrowser()) return t === !0 ? o("polarisGetInstallAppHref").getInstallIGLiteCarbonAppHref(n == null ? "instagramlitecarbon" : n) : o("polarisGetInstallAppHref").getInstallAppHref();
        if (o("polarisGetAppPlatform").isAndroid() && o("PolarisUA").isOpera()) {
            var r;
            return L(e.androidAppLink, t === !0, n, e.utmMedium, e.webFallbackPath, e.fallbackToWeb, (r = e.isIgLiteCarbonDeeplink) != null ? r : t === !0)
        } else if (o("polarisGetAppPlatform").isIOS()) {
            var a, i;
            return h((a = e.originalPath) != null ? a : "", e.webFallbackPath, (i = e.fallbackToWeb) != null ? i : !1, e.overrideUrl)
        } else if (e.androidAppLink != null) {
            var l;
            return L(e.androidAppLink, t, n, e.utmMedium, e.webFallbackPath, e.fallbackToWeb, (l = e.isIgLiteCarbonDeeplink) != null ? l : t === !0)
        }
        return null
    }

    function m(e) {
        return p.apply(this, arguments)
    }

    function p() {
        return p = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
            var n = t.androidAppLink,
                a = t.fallbackToWeb,
                i = t.iOSAppLink,
                l = t.isInstagramLiteCarbon,
                s = t.originalPath,
                u = t.overrideUrl,
                c = t.referrerString,
                d = t.skipOpenAppDeeplinkAttempt,
                m = t.utmCampaignDefault,
                p = t.utmMedium,
                _ = t.webFallbackPath,
                f = l,
                h = r("justknobx")._("3146") ? new(e || (e = r("URI")))(window.location.href).getQueryData().utm_campaign : null,
                b = h != null ? h : m;
            g(l, b, p) && (f = !0), o("PolarisUA").isMobile() && o("PolarisConfig").isLoggedOutUser() && d === !0 ? (e || (e = r("URI"))).goURIOnWindow(l === !0 ? o("polarisGetInstallAppHref").getInstallIGLiteCarbonAppHref(b == null ? "instagramlitecarbon" : b) : o("polarisGetInstallAppHref").getInstallAppHref()) : o("PolarisUA").isMobile() && o("PolarisUA").isBrokenDeeplinkingInAppBrowser() ? l === !0 ? o("PolarisNavigationUtils").openURLWithFullPageReload(o("polarisGetInstallAppHref").getInstallIGLiteCarbonAppHref(b == null ? "instagramlitecarbon" : b)) : o("PolarisNavigationUtils").openURLWithFullPageReload(o("polarisGetInstallAppHref").getInstallAppHref()) : o("polarisGetAppPlatform").isAndroid() && o("PolarisUA").isOpera() ? E(n, f === !0, b, p, _, a) : o("polarisGetAppPlatform").isIOS() ? y(i, s, _, a, u) : n != null && (yield I(f)) ? (o("PolarisIsLoggedIn").isLoggedIn() && o("PolarisLoggedInCtaLogger").logLoggedInCtaEvent({
                ctaType: "preload",
                ctaVersion: f === !0 ? "instagramlitecarbon" : "",
                eventName: "preload_app_open_click"
            }), C(n, s, f, b, p)) : n != null ? E(n, f, b, p, _, a, c) : r("FBLogger")("ig_web").mustfix("No app selected when clicking open in app")
        }), p.apply(this, arguments)
    }

    function _() {
        return navigator !== void 0 && typeof navigator.getInstalledRelatedApps == "function" && window.top === window
    }

    function f(t, n, a, i, l, s) {
        s === void 0 && (s = !0);
        var c = o("PolarisIsLoggedIn").isLoggedIn() === !0 ? "0" : "1",
            d = n === !0 ? new(e || (e = r("URI")))(o("polarisGetInstallAppHref").getInstallIGLiteCarbonAppHref("instagramlitecarbon", i != null ? i : "unknown")) : new(e || (e = r("URI")))(o("polarisGetInstallAppHref").getInstallAppHref(a != null ? a : "unknown", i != null ? i : "unknown")),
            m = d.getQueryData().referrer,
            p = "applink.instagram.com";
        o("PolarisUA").isChrome() && l !== !0 && (p = "https://" + p);
        var _ = o("InstagramQueryParamsHelper").appendQueryParams(p + r("polarisAppendDeeplinkQueryParams")(t != null ? t : ""), {
            fall_back_to_web: "false",
            instagram_carbon: n === !0 ? "true" : "false",
            install_referrer: m,
            original_path: t != null ? t : "",
            preload_test_type: c,
            use_android_preload: "true"
        });
        if (n === !0) {
            var f, g;
            r("InstagramODS").incr("web.logging.preload_ods.polaris_iglite_redirect_to_applink"), s && typeof window != "undefined" && ((f = window) == null || (f = f.navigator) == null || (f = f.storage) == null ? void 0 : f.estimate) !== void 0 && ((u || (u = r("performance"))) == null || (g = (u || (u = r("performance"))).memory) == null ? void 0 : g.jsHeapSizeLimit) !== void 0 && r("qex")._("481") === !0 && navigator.storage.estimate().then(function(e) {
                var t = (u || (u = r("performance"))).memory.jsHeapSizeLimit;
                e.quota < t * 2 ? r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.logging.preload_ods.polaris_iglite_redirect_to_applink.possible_incognito.is_chrome." + String(o("PolarisUA").isChrome())) : r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.logging.preload_ods.polaris_iglite_redirect_to_applink.probably_not_incognito.is_chrome." + String(o("PolarisUA").isChrome()))
            }).catch(function(e) {
                r("FBLogger")("ig_web").catching(e)
            })
        } else r("InstagramODS").incr("web.logging.preload_ods.instagram_redirect_to_applink");
        return _
    }

    function g(e, t, n) {
        if (e === !1 || e === null || e === void 0) {
            var a = o("PolarisIgLiteCarbonUpsellsUtils").isIgLiteCarbonUpsellsEligible();
            if (a) {
                r("InstagramODS").incr("web.iglite.open_in_app_targeting_discrepancy.iglite_audience_with_non_iglite_targeting"), r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.iglite.open_in_app_targeting_discrepancy.iglite_audience_with_non_iglite_targeting.utm_campaign." + String(t)), r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.iglite.open_in_app_targeting_discrepancy.iglite_audience_with_non_iglite_targeting.utm_medium." + String(n));
                var i = r("qex")._("748");
                if (i === !0) return !0
            }
        }
        return !1
    }

    function h(e, t, n, a) {
        n === void 0 && (n = !1);
        var i = a != null ? a : r("polarisAppendDeeplinkQueryParams")(e),
            l = o("InstagramQueryParamsHelper").appendQueryParams("https://applink.instagram.com" + i, babelHelpers.extends({
                fall_back_to_web: n ? "true" : "false"
            }, t != null && {
                fall_back_path: t
            }));
        return l
    }

    function y(e, t, n, a, i) {
        a === void 0 && (a = !1);
        var l;
        if (t != null && t !== "" && k(t)) {
            var u = i != null ? i : r("polarisAppendDeeplinkQueryParams")(t);
            l = o("InstagramQueryParamsHelper").appendQueryParams("https://applink.instagram.com" + u, babelHelpers.extends({
                fall_back_to_web: a ? "true" : "false"
            }, n != null && {
                fall_back_path: n
            }))
        }
        if (l != null) {
            if (e != null && r("PolarisCookieAppOpenExposure").enable_ios_intent_link_before_applink) {
                O(e, l);
                return
            }
            o("PolarisNavigationUtils").openURLWithFullPageReload(l)
        } else e != null || s(0, 51506), F(e, null)
    }

    function C(e, t, n, o, a) {
        _() ? (r("InstagramODS").incr("web.logging.get_installed_related_apps.start"), navigator.getInstalledRelatedApps().then(function(i) {
            var l = !1,
                s = !1;
            for (var u of i) u.id === "com.instagram.lite" ? l = !0 : u.id === "com.instagram.android" && (s = !0);
            l ? (r("InstagramODS").incr("web.logging.get_installed_related_apps.iglite_chrome_intent"), E(e, !0, o, a)) : s ? (r("InstagramODS").incr("web.logging.get_installed_related_apps.ig4a_chrome_intent"), E(e, !1, o, a)) : (r("InstagramODS").incr("web.logging.get_installed_related_apps.applink_fallback"), v(e, t, n, o, a)), r("InstagramODS").incr("web.logging.get_installed_related_apps.end")
        }).catch(function(e) {
            r("FBLogger")("ig_web").catching(e)
        })) : (r("InstagramODS").incr("web.logging.get_installed_related_apps.redirect_using_old_mechanism"), v(e, t, n, o, a))
    }

    function b(e, t, n, r) {
        r === void 0 && (r = !0), e != null || s(0, 51506);
        var o = f(t, !0, n, "applink_redirect_using_intent", !0, r);
        return S(o)
    }

    function v(e, t, n, a, i) {
        var l = null,
            u = null,
            c = null;
        if (o("PolarisUA").isChrome() && n === !0) {
            u = r("qex")._("4672"), c = !0, u === !0 ? l = "open_ig4a_first_using_intent_fallback_to_playstore" : c === !0 && (l = "applink_redirect_using_intent");
            var d = o("polarisGetInstallAppHref").getInstallIGLiteCarbonAppHref("instagramlitecarbon", l != null ? l : "");
            if (e != null || s(0, 51506), u === !0) {
                var m = o("polarisBuildIntent").buildAndroidIntent(e, d);
                o("PolarisNavigationUtils").openURLWithFullPageReload(m);
                return
            }
        }
        var p = f(t, n, a, l != null ? l : i, c);
        !o("PolarisUA").isChrome() || c === !0 ? o("PolarisNavigationUtils").openURLWithFullPageReload(S(p)) : o("PolarisNavigationUtils").openURLWithFullPageReload(p)
    }

    function S(e) {
        return "intent://" + e + "#Intent;action=android.intent.action.VIEW;scheme=https;end"
    }

    function R(e, t, n, a) {
        var i = e.get(n);
        if (!r("isStringNullOrEmpty")(i) || !r("isStringNullOrEmpty")(a)) {
            var l;
            return o("InstagramQueryParamsHelper").appendQueryParams(t, (l = {}, l[n] = i != null ? i : a, l))
        }
        return t
    }

    function L(e, t, n, r, a, i, l) {
        i === void 0 && (i = !1);
        var u = l != null ? l : t === !0;
        e != null || s(0, 51506);
        var c = n != null ? n : "unknown";
        n == null && t === !0 && (c = "instagramlitecarbon");
        var d = t === !0 ? o("polarisGetInstallAppHref").getInstallIGLiteCarbonAppHref(c, r) : o("polarisGetInstallAppHref").getInstallAppHref(c, r);
        i && a != null && (d = o("PolarisLinkBuilder").BASE_INSTAGRAM_URL + a);
        var m;
        return u === !0 ? m = o("polarisBuildIntent").buildAndroidIGLiteCarbonIntent(e, d) : m = o("polarisBuildIntent").buildAndroidIntent(e, d), m
    }

    function E(e, t, n, r, a, i, l) {
        i === void 0 && (i = !1), l === void 0 && (l = null), e != null || s(0, 51506);
        var u = n != null ? n : "unknown";
        n == null && t === !0 && (u = "instagramlitecarbon");
        var c = t === !0 ? o("polarisGetInstallAppHref").getInstallIGLiteCarbonAppHref(u, r) : o("polarisGetInstallAppHref").getInstallAppHref(u, r);
        i && a != null && (c = o("PolarisLinkBuilder").BASE_INSTAGRAM_URL + a), l != null && (c = o("PolarisConfigConstants").googlePlayUrl + "&referrer=" + l);
        var d = t === !0 ? o("polarisBuildIntent").buildAndroidIGLiteCarbonIntent(e, c) : o("polarisBuildIntent").buildAndroidIntent(e, c);
        o("PolarisNavigationUtils").openURLWithFullPageReload(d)
    }

    function k(e) {
        var t = "^/accounts/activity/$|^/notifications/$";
        try {
            var n = new RegExp(t);
            return !e.match(n)
        } catch (e) {
            return !0
        }
    }

    function I(e) {
        return T.apply(this, arguments)
    }

    function T() {
        return T = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            return e === !0 ? D() : o("polarisGetAppPlatform").isAndroid() && o("PolarisUA").isChrome() && o("PolarisIsLoggedIn").isLoggedIn() === !1 && (yield P()) ? r("qex")._("1402") === !0 : !1
        }), T.apply(this, arguments)
    }

    function D() {
        return o("polarisGetAppPlatform").isAndroid() && o("PolarisUA").isChrome() && o("PolarisIsLoggedIn").isLoggedIn() === !1 ? r("gkx")("174") === !0 : o("polarisGetAppPlatform").isAndroid() && o("PolarisUA").isChrome() && o("PolarisIsLoggedIn").isLoggedIn() === !0 ? r("qex")._("1488") === !0 : !1
    }
    var x = "com.facebook.appmanager",
        $ = 110;

    function P() {
        return N.apply(this, arguments)
    }

    function N() {
        return N = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            var e = yield M();
            return e === null ? !1 : A(e)
        }), N.apply(this, arguments)
    }

    function M() {
        return w.apply(this, arguments)
    }

    function w() {
        return w = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            try {
                if (typeof navigator.getInstalledRelatedApps == "function" && window.top === window) {
                    var e = yield navigator.getInstalledRelatedApps(), t = e.find(function(e) {
                        return e.id === x
                    });
                    if (t != null) return t.version
                }
            } catch (e) {
                var n = r("getErrorSafe")(e);
                r("FBLogger")("ig_web").catching(n)
            }
            return null
        }), w.apply(this, arguments)
    }

    function A(e) {
        if (typeof e != "string") return !1;
        var t = e.split("."),
            n = parseInt(t[0], 10);
        return isNaN(n) ? !1 : n >= $
    }

    function F(t, n) {
        var a = typeof n == "string";
        if (!o("polarisGetAppPlatform").isIOS()) {
            a && (window.top.location = n);
            return
        }
        o("PolarisUA").isTwitterWebview() && (a = !1);
        var i = [],
            l = !1,
            s = function() {
                i.forEach(window.clearTimeout), i = []
            };
        ["pagehide", "beforeunload", "blur"].forEach(function(e) {
            r("CometEventListener").listen(window, e, s)
        }), a && i.push(window.setTimeout(function() {
            if (l = !0, !r("isStringNullOrEmpty")(n)) try {
                window.top.location = n
            } catch (e) {
                o("PolarisNavigationUtils").openURLWithFullPageReload(n)
            }
        }, 1e3)), i.push(window.setTimeout(function() {
            if (l)
                if (o("PolarisQueryParams").hasBypassQueryParam()) {
                    var t = new(e || (e = r("URI")))(window.location.href);
                    o("PolarisNavigationUtils").openURLWithFullPageReload(t.removeQueryData(o("PolarisQueryParams").BYPASS_QUERY_PARAM).toString())
                } else window.location.reload()
        }, 2e3)), o("PolarisNavigationUtils").openURLWithFullPageReload("instagram://" + r("polarisAppendDeeplinkQueryParams")(t))
    }

    function O(e, t) {
        var n = t != null;
        if (!o("polarisGetAppPlatform").isIOS()) {
            n && (window.top.location = t);
            return
        }
        o("PolarisUA").isTwitterWebview() && (n = !1);
        var a = null,
            i = function() {
                a && window.clearTimeout(a), l.remove()
            },
            l = r("CometEventListener").listen(window, "pagehide", i);
        n && (a = window.setTimeout(function() {
            if (document.hidden) {
                i();
                return
            }
            if (!r("isStringNullOrEmpty")(t)) try {
                window.top.location = t
            } catch (e) {
                o("PolarisNavigationUtils").openURLWithFullPageReload(t)
            }
        }, 1e3)), o("PolarisNavigationUtils").openURLWithFullPageReload("instagram://" + r("polarisAppendDeeplinkQueryParams")(e))
    }
    l.openInApp = c, l.getOpenInAppHref = d, l.getOpenInIOSLink = h, l.getAndroidOpenInAppLink = L
}), 98)
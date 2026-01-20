__d("usePolarisStarterPackCustomData", ["fbt", "PolarisNavigationUtils", "PolarisOpenInApp", "PolarisUA", "StarterPackUtils", "XPolarisMultiStepSignupControllerRouteBuilder", "XPolarisStarterPackControllerRouteBuilder", "polarisGetAppPlatform", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = (e || (e = o("react"))).useCallback;

    function c(e) {
        var t = o("react-compiler-runtime").c(18),
            n = e.creatorsProfilePicArray,
            a = e.creatorUserIds,
            i = e.starterPackName,
            l = e.starterPackShortcode,
            u;
        t[0] !== i || t[1] !== l ? (u = function() {
            var e = o("PolarisUA").isMobile() && (o("polarisGetAppPlatform").isAndroid() || o("polarisGetAppPlatform").isIOS()),
                t = r("XPolarisStarterPackControllerRouteBuilder").buildURL({
                    list_name: i != null ? i : "",
                    shortcode: l != null ? l : ""
                });
            o("StarterPackUtils").saveStarterPackToClipboard("https://www.instagram.com" + t, l != null ? l : ""), e && o("PolarisOpenInApp").openInApp({
                androidAppLink: t,
                fallbackToWeb: !1,
                iOSAppLink: t,
                originalPath: t,
                referrerString: "instagram.com" + t
            })
        }, t[0] = i, t[1] = l, t[2] = u) : u = t[2];
        var c = u,
            d;
        t[3] !== a || t[4] !== i ? (d = function() {
            return o("PolarisNavigationUtils").openURL(r("XPolarisMultiStepSignupControllerRouteBuilder").buildURL({
                starter_pack_creator_user_ids: a != null ? a : [],
                starter_pack_name: i != null ? i : "",
                step_name: "phone"
            }))
        }, t[3] = a, t[4] = i, t[5] = d) : d = t[5];
        var m = d;
        if (n == null || a == null || i == null || l == null) {
            var p;
            return t[6] === Symbol.for("react.memo_cache_sentinel") ? (p = {
                customData: null
            }, t[6] = p) : p = t[6], p
        }
        var _;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? (_ = s._( /*BTDS*/ "Continue in app"), t[7] = _) : _ = t[7];
        var f;
        t[8] !== c ? (f = {
            eventNameV2: "signup_app_with_starter_pack_info",
            label: _,
            onClick: c
        }, t[8] = c, t[9] = f) : f = t[9];
        var g;
        t[10] === Symbol.for("react.memo_cache_sentinel") ? (g = s._( /*BTDS*/ "Continue on web"), t[10] = g) : g = t[10];
        var h;
        t[11] !== m ? (h = {
            eventNameV2: "signup_web_with_starter_pack_info",
            label: g,
            onClick: m
        }, t[11] = m, t[12] = h) : h = t[12];
        var y;
        return t[13] !== n || t[14] !== i || t[15] !== f || t[16] !== h ? (y = {
            customData: {
                customPrimaryCTA: f,
                customSecondaryCTA: h,
                starterPackName: i,
                starterPackProfilePicArray: n
            }
        }, t[13] = n, t[14] = i, t[15] = f, t[16] = h, t[17] = y) : y = t[17], y
    }
    l.default = c
}), 226)
__d("usePolarisLoginAction", ["PolarisLinkBuilder", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutUpsellStrings", "PolarisLoginActionLoginWithFBJSSDK", "PolarisLoginActionOneTapLogin", "PolarisNavigationReferrerUrlSession", "PolarisNavigationStrings", "PolarisReactRedux.react", "react", "react-compiler-runtime", "useCometRouterDispatcher", "useCometRouterState", "usePolarisFBConnectedUser", "usePolarisOneTapLoginInfo", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e) {
        var t = o("react-compiler-runtime").c(24),
            n = e.ctaTypeV2,
            a = e.loginReturnPath,
            i = e.loginSource,
            l = o("PolarisReactRedux.react").useDispatch(),
            s = r("useCometRouterDispatcher")(),
            u = r("usePolarisFBConnectedUser")(),
            c = r("usePolarisOneTapLoginInfo")(),
            d = r("usePolarisPageID")(),
            m = r("useCometRouterState")(),
            p, _, f;
        if (t[0] !== n || t[1] !== l || t[2] !== s || t[3] !== u || t[4] !== a || t[5] !== i || t[6] !== c || t[7] !== d) {
            if (f = null, u != null) {
                f = "login_with_fb";
                var g = u == null ? void 0 : u.username,
                    h;
                t[11] !== g ? (h = o("PolarisLoggedOutUpsellStrings").getContinueWithFB(g), t[11] = g, t[12] = h) : h = t[12], p = h, _ = function() {
                    l(o("PolarisLoginActionLoginWithFBJSSDK").loginWithFBJSSDK(babelHelpers.extends({}, a != null && {
                        next: a
                    }, {
                        ctaType: n,
                        loginSource: i,
                        pageID: d,
                        source: d
                    }), u.username))
                }
            } else if (c != null) {
                f = "login_with_one_tap";
                var y;
                t[13] !== c.username ? (y = o("PolarisLoggedOutUpsellStrings").getContinueWithFB(c.username), t[13] = c.username, t[14] = y) : y = t[14], p = y, _ = function() {
                    l(o("PolarisLoginActionOneTapLogin").oneTapLogin(babelHelpers.extends({
                        loginNonce: c.nonce
                    }, a != null && {
                        next: a
                    }, {
                        userId: c.userId
                    })))
                }
            } else f = "login", p = o("PolarisNavigationStrings").LOG_IN_TEXT, _ = function() {
                s == null || s.go(o("PolarisLinkBuilder").buildLoginLink(a, {
                    source: i
                }), {})
            };
            t[0] = n, t[1] = l, t[2] = s, t[3] = u, t[4] = a, t[5] = i, t[6] = c, t[7] = d, t[8] = p, t[9] = _, t[10] = f
        } else p = t[8], _ = t[9], f = t[10];
        var C;
        t[15] !== _ || t[16] !== n || t[17] !== f || t[18] !== d || t[19] !== m ? (C = function() {
            m != null && o("PolarisNavigationReferrerUrlSession").setCurrentUrlInformation(m, d), _(), f != null && o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent(f, n, d)
        }, t[15] = _, t[16] = n, t[17] = f, t[18] = d, t[19] = m, t[20] = C) : C = t[20];
        var b = C,
            v;
        return t[21] !== p || t[22] !== b ? (v = [p, b], t[21] = p, t[22] = b, t[23] = v) : v = t[23], v
    }
    l.default = u
}), 98)
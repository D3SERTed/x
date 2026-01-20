__d("useTriggerLoggedOutDialog", ["CometRelay", "PolarisIsLoggedIn", "PolarisPostExternalSharingGating", "PolarisReactRedux.react", "PolarisUpsellActions", "polarisCookieModalReducer", "polarisUserSelectors", "react", "react-compiler-runtime", "usePolarisCentralizedUpsellState", "usePolarisHideProfilePageLandingDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect;

    function u(e) {
        var t = o("react-compiler-runtime").c(15),
            n = e === void 0 ? !1 : e,
            a = o("PolarisReactRedux.react").useDispatch(),
            i = o("CometRelay").useRelayEnvironment(),
            l = o("PolarisReactRedux.react").useSelector(o("polarisCookieModalReducer").isUserConsentModalVisible),
            u = r("usePolarisCentralizedUpsellState")(),
            c = u[0],
            d = c.isProfileOrPostPage,
            m = c.lastViewedOwnerID,
            p;
        t[0] !== d || t[1] !== m ? (p = function(t) {
            return d && m != null ? o("polarisUserSelectors").maybeGetUserById(t, m) : null
        }, t[0] = d, t[1] = m, t[2] = p) : p = t[2];
        var _ = o("PolarisReactRedux.react").useSelector(p),
            f = o("PolarisPostExternalSharingGating").useHidePostPageUpsellForPerfBoundaryTest() || n;
        f = r("usePolarisHideProfilePageLandingDialog")() || f;
        var g;
        t[3] !== (_ == null ? void 0 : _.isProfessionalAccount) || t[4] !== a || t[5] !== i || t[6] !== f || t[7] !== l ? (g = function() {
            if (!f && !o("PolarisIsLoggedIn").isLoggedIn() && !l) {
                var e;
                a(o("PolarisUpsellActions").displayLoggedOutHalfSheet(i, (e = _ == null ? void 0 : _.isProfessionalAccount) != null ? e : !1))
            }
        }, t[3] = _ == null ? void 0 : _.isProfessionalAccount, t[4] = a, t[5] = i, t[6] = f, t[7] = l, t[8] = g) : g = t[8];
        var h = _ == null ? void 0 : _.isProfessionalAccount,
            y;
        t[9] !== a || t[10] !== i || t[11] !== f || t[12] !== l || t[13] !== h ? (y = [h, a, i, l, f], t[9] = a, t[10] = i, t[11] = f, t[12] = l, t[13] = h, t[14] = y) : y = t[14], s(g, y)
    }
    l.default = u
}), 98)
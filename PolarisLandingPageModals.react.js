__d("PolarisLandingPageModals.react", ["CometRouteParams", "PolarisAccountRecoveryModalContainer.react", "PolarisAuthLimitedRegistrationHelpers", "PolarisDeniedRegistrationActionDialog.react", "PolarisReactRedux.react", "PolarisSSODisabledModalContainer.react", "PolarisSignupActions", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect;

    function c() {
        var e = o("react-compiler-runtime").c(14),
            t = o("CometRouteParams").useRouteParams(),
            n = t.yr,
            a = o("PolarisReactRedux.react").useDispatch(),
            i, l;
        e[0] !== a || e[1] !== n ? (i = function() {
            n === !0 && o("PolarisAuthLimitedRegistrationHelpers").hasRestrictedRegistration() && a(o("PolarisSignupActions").setShowRegulatoryConsentModal())
        }, l = [a, n], e[0] = a, e[1] = n, e[2] = i, e[3] = l) : (i = e[2], l = e[3]), u(i, l);
        var c = o("PolarisReactRedux.react").useSelector(p),
            _ = o("PolarisReactRedux.react").useSelector(m),
            f = o("PolarisReactRedux.react").useSelector(d),
            g;
        e[4] !== c ? (g = c && s.jsx(r("PolarisAccountRecoveryModalContainer.react"), {}), e[4] = c, e[5] = g) : g = e[5];
        var h;
        e[6] !== _ ? (h = _ && s.jsx(r("PolarisSSODisabledModalContainer.react"), {}), e[6] = _, e[7] = h) : h = e[7];
        var y;
        e[8] !== f ? (y = f && s.jsx(r("PolarisDeniedRegistrationActionDialog.react"), {}), e[8] = f, e[9] = y) : y = e[9];
        var C;
        return e[10] !== g || e[11] !== h || e[12] !== y ? (C = s.jsxs(s.Fragment, {
            children: [g, h, y]
        }), e[10] = g, e[11] = h, e[12] = y, e[13] = C) : C = e[13], C
    }

    function d(e) {
        var t, n;
        return (t = (n = e.signup) == null ? void 0 : n.regulatoryConsentModalShown) != null ? t : !1
    }

    function m(e) {
        var t, n;
        return (t = (n = e.fb) == null ? void 0 : n.showSSODisabledModal) != null ? t : !1
    }

    function p(e) {
        var t, n;
        return (t = (n = e.auth) == null || (n = n.accountRecovery) == null ? void 0 : n.showAccountRecoveryModal) != null ? t : !1
    }
    l.default = c
}), 98)
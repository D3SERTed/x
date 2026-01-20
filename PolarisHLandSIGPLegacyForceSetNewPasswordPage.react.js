__d("PolarisHLandSIGPLegacyForceSetNewPasswordPage.react", ["PolarisChallengeBloksWebHelpers.react", "PolarisChallengeShell.react", "PolarisPageMetadata.react", "PolarisReactRedux.react", "nullthrows", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = "HLandSIGPLegacyForceSetNewPasswordPage";

    function c() {
        var e = o("react-compiler-runtime").c(5),
            t = o("PolarisReactRedux.react").useSelector(m),
            n = o("PolarisReactRedux.react").useSelector(d),
            a = t != null,
            i = t == null ? void 0 : t.units[0].page_title,
            l;
        return e[0] !== t || e[1] !== i || e[2] !== a || e[3] !== n ? (l = a ? s.jsxs(r("PolarisChallengeShell.react"), {
            customizedButton: null,
            headerText: i,
            hideLanguageSwitcher: !0,
            hideMobileBackButton: !0,
            hideSwitchAccountsButton: !0,
            showDesktopNavLogoutLink: !0,
            showDesktopRewindButton: !0,
            step: n,
            children: [s.jsx(r("PolarisPageMetadata.react"), {
                id: u,
                title: i
            }), s.jsx(o("PolarisChallengeBloksWebHelpers.react").ChallengeBloksRenderer, {
                bloksData: r("nullthrows")(t)
            })]
        }) : null, e[0] = t, e[1] = i, e[2] = a, e[3] = n, e[4] = l) : l = e[4], l
    }

    function d(e) {
        var t;
        return (t = e.challenge.challenge) == null ? void 0 : t.step
    }

    function m(e) {
        var t;
        return (t = e.challenge.challenge) == null ? void 0 : t.bloksData
    }
    l.default = c
}), 98)
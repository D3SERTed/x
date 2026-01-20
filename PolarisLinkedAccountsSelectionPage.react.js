__d("PolarisLinkedAccountsSelectionPage.react", ["PolarisChallengeBloksWebHelpers.react", "PolarisChallengeShell.react", "PolarisPageMetadata.react", "PolarisReactRedux.react", "nullthrows", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = "LinkedAccountsSelectionPage";

    function c() {
        var e = o("react-compiler-runtime").c(4),
            t = o("PolarisReactRedux.react").useSelector(m),
            n = o("PolarisReactRedux.react").useSelector(d),
            a = t == null ? void 0 : t.units[0].page_title,
            i;
        return e[0] !== t || e[1] !== a || e[2] !== n ? (i = t != null ? s.jsxs(r("PolarisChallengeShell.react"), {
            customizedButton: null,
            headerText: a,
            hideLanguageSwitcher: !0,
            hideMobileBackButton: !0,
            hideSwitchAccountsButton: !0,
            showDesktopNavLogoutLink: !0,
            showDesktopRewindButton: !0,
            step: n,
            children: [s.jsx(r("PolarisPageMetadata.react"), {
                id: u,
                title: a
            }), s.jsx(o("PolarisChallengeBloksWebHelpers.react").ChallengeBloksRenderer, {
                bloksData: r("nullthrows")(t)
            })]
        }) : null, e[0] = t, e[1] = a, e[2] = n, e[3] = i) : i = e[3], i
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
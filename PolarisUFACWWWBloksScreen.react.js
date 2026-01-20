__d("PolarisUFACWWWBloksScreen.react", ["PolarisChallengeBloksWebHelpers.react", "PolarisChallengeShell.react", "PolarisPageMetadata.react", "PolarisReactRedux.react", "nullthrows", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = "UFACWWWBloksScreen";

    function c() {
        var e = o("react-compiler-runtime").c(10),
            t = o("PolarisReactRedux.react").useSelector(m),
            n = o("PolarisReactRedux.react").useSelector(d),
            a = t == null ? void 0 : t.units[0].page_title,
            i;
        e[0] !== a ? (i = s.jsx(r("PolarisPageMetadata.react"), {
            id: u,
            title: a
        }), e[0] = a, e[1] = i) : i = e[1];
        var l;
        e[2] !== t ? (l = r("nullthrows")(t), e[2] = t, e[3] = l) : l = e[3];
        var c;
        e[4] !== l ? (c = s.jsx(o("PolarisChallengeBloksWebHelpers.react").ChallengeBloksRenderer, {
            bloksData: l
        }), e[4] = l, e[5] = c) : c = e[5];
        var p;
        return e[6] !== n || e[7] !== i || e[8] !== c ? (p = s.jsxs(r("PolarisChallengeShell.react"), {
            customizedButton: null,
            hideLanguageSwitcher: !0,
            hideMobileBackButton: !0,
            hideMobileHeader: !1,
            hideSwitchAccountsButton: !0,
            showDesktopNavLogoutLink: !0,
            showDesktopResetButton: !1,
            showDesktopRewindButton: !1,
            showMobileLogoutButton: !0,
            step: n,
            children: [i, c]
        }), e[6] = n, e[7] = i, e[8] = c, e[9] = p) : p = e[9], p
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
__d("PolarisGenericIXTWWWBloksScreen.react", ["PolarisChallengeBloksWebHelpers.react", "PolarisChallengeShell.react", "PolarisPageMetadata.react", "PolarisReactRedux.react", "nullthrows", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = "GenericIXTWWWBloksScreen";

    function c() {
        var e = o("react-compiler-runtime").c(11),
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
        return e[6] !== a || e[7] !== n || e[8] !== i || e[9] !== c ? (p = s.jsxs(r("PolarisChallengeShell.react"), {
            customizedButton: null,
            headerText: a,
            hideLanguageSwitcher: !0,
            hideMobileBackButton: !0,
            hideSwitchAccountsButton: !0,
            step: n,
            children: [i, c]
        }), e[6] = a, e[7] = n, e[8] = i, e[9] = c, e[10] = p) : p = e[10], p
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
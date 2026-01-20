__d("PolarisIDVerificationRedirectToAppPage.react", ["ix", "IGCoreImage.react", "IGDSBox.react", "IGDSText.react", "PolarisChallengeShell.react", "PolarisIDVerificationChallengeConstants", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisUA", "nullthrows", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = "idVerificationRedirectToAppPage";

    function d() {
        var e = o("react-compiler-runtime").c(1),
            t;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = u.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            marginBottom: 6,
            position: "relative",
            children: u.jsx(r("IGCoreImage.react"), {
                alt: o("PolarisIDVerificationChallengeConstants").PAGE_ICON_DESC,
                src: {
                    light: s("163075")
                }
            })
        }), e[0] = t) : t = e[0], t
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e.title,
            a;
        return t[0] !== n ? (a = u.jsx(r("IGDSBox.react"), {
            marginBottom: 6,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                size: "headline2",
                textAlign: "center",
                weight: "light",
                children: n
            })
        }), t[0] = n, t[1] = a) : a = t[1], a
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e.description,
            a;
        return t[0] !== n ? (a = u.jsx(r("IGDSBox.react"), {
            marginBottom: 8,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                size: "body",
                textAlign: "center",
                weight: "light",
                children: n
            })
        }), t[0] = n, t[1] = a) : a = t[1], a
    }

    function _() {
        var e = o("react-compiler-runtime").c(23),
            t = o("PolarisReactRedux.react").useSelector(f),
            n = t.challenge,
            a, i, l, s;
        if (e[0] !== (n == null ? void 0 : n.challengeType) || e[1] !== (n == null ? void 0 : n.fields)) {
            var _ = r("nullthrows")(n == null ? void 0 : n.fields),
                g = n == null ? void 0 : n.challengeType,
                h;
            e[6] !== g ? (h = r("nullthrows")(g), e[6] = g, e[7] = h) : h = e[7], l = h;
            var y = r("nullthrows")(_ == null ? void 0 : _.challenge_use_case);
            a = o("PolarisUA").isMobile(), i = o("PolarisIDVerificationChallengeConstants").pageTitleTextFBT(y, a), s = o("PolarisIDVerificationChallengeConstants").pageDescriptionTextFBT(y), e[0] = n == null ? void 0 : n.challengeType, e[1] = n == null ? void 0 : n.fields, e[2] = a, e[3] = i, e[4] = l, e[5] = s
        } else a = e[2], i = e[3], l = e[4], s = e[5];
        var C = s,
            b = !a,
            v;
        e[8] !== i ? (v = u.jsx(r("PolarisPageMetadata.react"), {
            id: c,
            title: i
        }), e[8] = i, e[9] = v) : v = e[9];
        var S;
        e[10] === Symbol.for("react.memo_cache_sentinel") ? (S = u.jsx(d, {}), e[10] = S) : S = e[10];
        var R;
        e[11] !== i ? (R = u.jsx(m, {
            title: i
        }), e[11] = i, e[12] = R) : R = e[12];
        var L;
        e[13] !== C ? (L = u.jsx(p, {
            description: C
        }), e[13] = C, e[14] = L) : L = e[14];
        var E;
        e[15] !== R || e[16] !== L ? (E = u.jsxs(r("IGDSBox.react"), {
            padding: 8,
            position: "relative",
            children: [S, R, L]
        }), e[15] = R, e[16] = L, e[17] = E) : E = e[17];
        var k;
        return e[18] !== l || e[19] !== b || e[20] !== v || e[21] !== E ? (k = u.jsxs(r("PolarisChallengeShell.react"), {
            hideLanguageSwitcher: !0,
            hideSwitchAccountsButton: !0,
            showDesktopNavLogoutLink: b,
            step: l,
            children: [v, E]
        }), e[18] = l, e[19] = b, e[20] = v, e[21] = E, e[22] = k) : k = e[22], k
    }

    function f(e) {
        return e.challenge
    }
    l.default = _
}), 98)
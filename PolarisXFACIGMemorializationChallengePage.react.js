__d("PolarisXFACIGMemorializationChallengePage.react", ["fbt", "ix", "IGCoreImage.react", "IGDSBox.react", "IGDSButton.react", "IGDSSpinner.react", "IGDSText.react", "IGDSTextVariants.react", "IGWebBloksApp", "PolarisChallengeShell.react", "PolarisConfig", "PolarisLogoutActions", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisXFACIGMemorializationChallengeConstants", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = e.useState,
        m = "IGMemorializationXFACScreen",
        p = "ig_memorialized_xfac_appeal_challenge";

    function _(e) {
        var t = o("react-compiler-runtime").c(28),
            n = e.onShowXfacAppeal,
            a = o("PolarisConfig").getViewerData_DO_NOT_USE(),
            i = o("PolarisReactRedux.react").useDispatch(),
            l;
        t[0] !== i ? (l = function() {
            i(o("PolarisLogoutActions").logout({
                source: p,
                viewerId: o("PolarisConfig").getViewerId()
            }))
        }, t[0] = i, t[1] = l) : l = t[1];
        var d = l,
            m = r("IGDSBox.react"),
            _ = "center",
            f = 8,
            g = 300,
            h;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (h = s._( /*BTDS*/ "Video selfie icon"), t[2] = h) : h = t[2];
        var y;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (y = c.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            marginBottom: 2,
            children: c.jsx(r("IGCoreImage.react"), {
                alt: h,
                objectFit: "cover",
                src: {
                    dark: u("379154"),
                    light: u("379156")
                }
            })
        }), t[3] = y) : y = t[3];
        var C = r("IGDSBox.react"),
            b = 4,
            v;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (v = c.jsx(r("IGDSBox.react"), {
            marginBottom: 8,
            children: c.jsx(r("IGDSText.react"), {
                size: "headline2",
                textAlign: "center",
                weight: "bold",
                children: o("PolarisXFACIGMemorializationChallengeConstants").HEADER_TEXT
            })
        }), t[4] = v) : v = t[4];
        var S = r("IGDSBox.react"),
            R = 150,
            L = r("IGDSBox.react"),
            E = 4,
            k = o("PolarisXFACIGMemorializationChallengeConstants").getDescriptionTextP1(a == null ? void 0 : a.username),
            I;
        t[5] !== L || t[6] !== k ? (I = c.jsx(L, {
            marginBottom: E,
            children: k
        }), t[5] = L, t[6] = k, t[7] = I) : I = t[7];
        var T;
        t[8] === Symbol.for("react.memo_cache_sentinel") ? (T = c.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            color: "secondaryText",
            textAlign: "center",
            children: o("PolarisXFACIGMemorializationChallengeConstants").DESCRIPTION_TEXT_P2
        }), t[8] = T) : T = t[8];
        var D;
        t[9] !== S || t[10] !== I ? (D = c.jsxs(S, {
            minWidth: R,
            children: [I, T]
        }), t[9] = S, t[10] = I, t[11] = D) : D = t[11];
        var x;
        t[12] !== C || t[13] !== D || t[14] !== v ? (x = c.jsxs(C, {
            margin: b,
            children: [v, D]
        }), t[12] = C, t[13] = D, t[14] = v, t[15] = x) : x = t[15];
        var $;
        t[16] !== n ? ($ = c.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            children: c.jsx(r("IGDSButton.react"), {
                display: "block",
                fullWidth: !0,
                label: o("PolarisXFACIGMemorializationChallengeConstants").PRIMARY_BUTTON_TEXT,
                onClick: function() {
                    return n()
                },
                size: "large"
            })
        }), t[16] = n, t[17] = $) : $ = t[17];
        var P;
        t[18] !== d ? (P = c.jsx(r("IGDSBox.react"), {
            children: c.jsx(r("IGDSButton.react"), {
                display: "block",
                fullWidth: !0,
                label: o("PolarisXFACIGMemorializationChallengeConstants").NOT_NOW_BUTTON_TEXT,
                onClick: d,
                size: "large",
                variant: "secondary"
            })
        }), t[18] = d, t[19] = P) : P = t[19];
        var N;
        t[20] !== $ || t[21] !== P ? (N = c.jsxs(r("IGDSBox.react"), {
            margin: 2,
            minWidth: 300,
            children: [$, P]
        }), t[20] = $, t[21] = P, t[22] = N) : N = t[22];
        var M;
        return t[23] !== m || t[24] !== x || t[25] !== N || t[26] !== y ? (M = c.jsxs(m, {
            alignItems: _,
            margin: f,
            minWidth: g,
            children: [y, x, N]
        }), t[23] = m, t[24] = x, t[25] = N, t[26] = y, t[27] = M) : M = t[27], M
    }

    function f() {
        var e = o("react-compiler-runtime").c(5),
            t = o("PolarisReactRedux.react").useSelector(g),
            n;
        if (e[0] !== t) {
            var a;
            n = (a = t.split("appeal_id=")[1].split('"')[0]) != null ? a : "", e[0] = t, e[1] = n
        } else n = e[1];
        var i = n,
            l;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = c.jsx(r("IGDSBox.react"), {
            height: 500,
            position: "relative",
            children: c.jsx(r("IGDSSpinner.react"), {
                position: "absolute"
            })
        }), e[2] = l) : l = e[2];
        var s;
        return e[3] !== i ? (s = c.jsx(r("IGDSBox.react"), {
            margin: 8,
            children: c.jsx(r("IGWebBloksApp"), {
                appId: "com.bloks.www.xfac.flow",
                loadingFallback: l,
                params: {
                    appeal_id: i,
                    show_nav_bar: !1
                }
            })
        }), e[3] = i, e[4] = s) : s = e[4], s
    }

    function g(e) {
        var t;
        return (t = e.challenge.challenge) == null ? void 0 : t.bloksData.units[0].bloks_data.layout.bloks_payload.tree["bk.components.internal.Action"].handler
    }

    function h() {
        var e = o("react-compiler-runtime").c(8),
            t = d(!1),
            n = t[0],
            a = t[1],
            i;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = c.jsx(r("PolarisPageMetadata.react"), {
            id: m
        }), e[0] = i) : i = e[0];
        var l;
        e[1] !== n ? (l = !n && c.jsx(_, {
            onShowXfacAppeal: function() {
                return a(!0)
            }
        }), e[1] = n, e[2] = l) : l = e[2];
        var s;
        e[3] !== n ? (s = n && c.jsx(f, {}), e[3] = n, e[4] = s) : s = e[4];
        var u;
        return e[5] !== l || e[6] !== s ? (u = c.jsxs(r("PolarisChallengeShell.react"), {
            hideLanguageSwitcher: !0,
            hideMobileBackButton: !0,
            hideSwitchAccountsButton: !0,
            showDesktopNavLogoutLink: !0,
            showMobileLogoutButton: !0,
            step: "",
            children: [i, l, s]
        }), e[5] = l, e[6] = s, e[7] = u) : u = e[7], u
    }
    l.default = h
}), 226)
__d("PolarisUpdateEmailChallengePage.react", ["IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextInput.react", "IGDSTextVariants.react", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisChallengeStrings", "PolarisConfig", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisUpdatEmailChallengeConstants", "PolarisUserAvatar.react", "nullthrows", "react", "react-compiler-runtime", "usePolarisChallengeDispatch"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState,
        c = "UpdateEmailPage";

    function d(e) {
        var t, n, a = o("react-compiler-runtime").c(29),
            i = e.newEmail,
            l = e.showNotNow,
            u = o("PolarisReactRedux.react").useSelector(m),
            c = u.challenge,
            d = u.requestInFlight,
            p = c == null || (t = c.navigation) == null ? void 0 : t.forward,
            _;
        a[0] !== p ? (_ = r("nullthrows")(p), a[0] = p, a[1] = _) : _ = a[1];
        var f = _,
            g = c == null ? void 0 : c.challengeType,
            h;
        a[2] !== g ? (h = r("nullthrows")(g), a[2] = g, a[3] = h) : h = a[3];
        var y = h,
            C = c == null || (n = c.fields) == null ? void 0 : n.email,
            b;
        a[4] !== C ? (b = r("nullthrows")(C), a[4] = C, a[5] = b) : b = a[5];
        var v = b,
            S = c == null ? void 0 : c.challenge_context,
            R;
        a[6] !== S ? (R = r("nullthrows")(S), a[6] = S, a[7] = R) : R = a[7];
        var L = R,
            E = o("usePolarisChallengeDispatch").usePolarisChallengeDispatch(),
            k = i === v || d,
            I;
        a[8] !== L || a[9] !== E || a[10] !== f || a[11] !== i || a[12] !== y ? (I = function() {
            E(o("PolarisChallengeActions").proceedChallenge(f, y, {
                challenge_context: L,
                email: i
            }))
        }, a[8] = L, a[9] = E, a[10] = f, a[11] = i, a[12] = y, a[13] = I) : I = a[13];
        var T;
        a[14] !== d || a[15] !== I || a[16] !== k ? (T = s.jsx(r("IGDSBox.react"), {
            marginBottom: 4,
            children: s.jsx(r("IGDSButton.react"), {
                display: "block",
                isDisabled: k,
                isLoading: d,
                label: o("PolarisUpdatEmailChallengeConstants").UPDATE_EMAIL_BUTTON_TEXT,
                onClick: I,
                size: "large"
            })
        }), a[14] = d, a[15] = I, a[16] = k, a[17] = T) : T = a[17];
        var D;
        a[18] !== v || a[19] !== L || a[20] !== E || a[21] !== f || a[22] !== d || a[23] !== l || a[24] !== y ? (D = l && s.jsx(r("IGDSButton.react"), {
            display: "block",
            isDisabled: d,
            isLoading: d,
            label: o("PolarisChallengeStrings").NOT_NOW,
            onClick: function() {
                E(o("PolarisChallengeActions").proceedChallenge(f, y, {
                    challenge_context: L,
                    email: v
                }))
            },
            size: "large",
            variant: "secondary"
        }), a[18] = v, a[19] = L, a[20] = E, a[21] = f, a[22] = d, a[23] = l, a[24] = y, a[25] = D) : D = a[25];
        var x;
        return a[26] !== T || a[27] !== D ? (x = s.jsxs(r("IGDSBox.react"), {
            margin: 4,
            children: [T, D]
        }), a[26] = T, a[27] = D, a[28] = x) : x = a[28], x
    }

    function m(e) {
        return e.challenge
    }

    function p() {
        var e = o("react-compiler-runtime").c(22),
            t = o("PolarisReactRedux.react").useSelector(f),
            n = o("PolarisReactRedux.react").useSelector(_),
            a;
        e[0] !== n ? (a = n != null && n !== "" && !n.endsWith("@example.com"), e[0] = n, e[1] = a) : a = e[1];
        var i = a,
            l;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = o("PolarisConfig").getViewerData_DO_NOT_USE(), e[2] = l) : l = e[2];
        var m = l,
            p = u(n != null && i ? n : ""),
            g = p[0],
            h = p[1],
            y;
        e[3] !== g || e[4] !== i ? (y = s.jsx(d, {
            newEmail: g,
            showNotNow: i
        }), e[3] = g, e[4] = i, e[5] = y) : y = e[5];
        var C;
        e[6] === Symbol.for("react.memo_cache_sentinel") ? (C = s.jsx(r("PolarisPageMetadata.react"), {
            id: c
        }), e[6] = C) : C = e[6];
        var b, v;
        e[7] === Symbol.for("react.memo_cache_sentinel") ? (b = s.jsx(r("IGDSBox.react"), {
            marginBottom: 4,
            children: s.jsx(r("PolarisUserAvatar.react"), {
                isLink: !1,
                profilePictureUrl: m == null ? void 0 : m.profile_pic_url,
                size: 70
            })
        }), v = (m == null ? void 0 : m.username) != null && s.jsx(o("IGDSTextVariants.react").IGDSTextTitle, {
            textAlign: "center",
            children: "@" + m.username
        }), e[7] = b, e[8] = v) : (b = e[7], v = e[8]);
        var S;
        e[9] === Symbol.for("react.memo_cache_sentinel") ? (S = s.jsx(r("IGDSBox.react"), {
            marginBottom: 5,
            marginTop: 5,
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextHeadline2, {
                children: o("PolarisUpdatEmailChallengeConstants").UPDATE_EMAIL_HEADER
            })
        }), e[9] = S) : S = e[9];
        var R = i ? o("PolarisUpdatEmailChallengeConstants").UPDATE_EMAIL_DESCRIPTION : o("PolarisUpdatEmailChallengeConstants").UPDATE_EMAIL_DESCRIPTION_STRONG_TONE,
            L;
        e[10] !== R ? (L = s.jsx(r("IGDSBox.react"), {
            marginBottom: 5,
            children: s.jsx(r("IGDSText.react"), {
                color: "secondaryText",
                textAlign: "center",
                children: R
            })
        }), e[10] = R, e[11] = L) : L = e[11];
        var E;
        e[12] === Symbol.for("react.memo_cache_sentinel") ? (E = function(t) {
            return h(t.target.value)
        }, e[12] = E) : E = e[12];
        var k;
        e[13] !== g ? (k = s.jsx(r("IGDSTextInput.react"), {
            name: "email",
            onChange: E,
            type: "email",
            value: g
        }), e[13] = g, e[14] = k) : k = e[14];
        var I;
        e[15] !== k || e[16] !== L ? (I = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            margin: 4,
            children: [b, v, S, L, k]
        }), e[15] = k, e[16] = L, e[17] = I) : I = e[17];
        var T;
        return e[18] !== t || e[19] !== I || e[20] !== y ? (T = s.jsxs(r("PolarisChallengeShell.react"), {
            customizedButton: y,
            hideLanguageSwitcher: !0,
            hideMobileBackButton: !0,
            hideSwitchAccountsButton: !0,
            step: t,
            children: [C, I]
        }), e[18] = t, e[19] = I, e[20] = y, e[21] = T) : T = e[21], T
    }

    function _(e) {
        var t;
        return (t = e.challenge.challenge) == null || (t = t.fields) == null ? void 0 : t.email
    }

    function f(e) {
        var t;
        return (t = e.challenge.challenge) == null ? void 0 : t.step
    }
    l.default = p
}), 98)
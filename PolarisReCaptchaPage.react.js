__d("PolarisReCaptchaPage.react", ["IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisContentChallengeConstants", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisRecaptcha", "PolarisRecaptchaChallengeConstants", "PolarisUA", "PolarisUfixIGChallengeButtonFalcoEvent", "PolarisUfixIGChallengeNavigationFalcoEvent", "PolarisUfixIGChallengeStartFlowFalcoEvent", "nullthrows", "react", "react-compiler-runtime", "usePolarisChallengeDispatch"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useEffect,
        m = u.useState,
        p = "reCaptchaPage",
        _ = "RECAPTCHA",
        f = "web",
        g = "WebUniversalHackedLockChallenge",
        h = "LoginWebRecaptchaChallenge",
        y = "LoginWebWeakPasswordRecaptchaChallenge",
        C = "PRAccountRecoverySmsRecaptchaFrictionChallenge";

    function b(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.captchaSet,
            a = e.inFlight,
            i = e.onClick,
            l = !n || a,
            u;
        return t[0] !== a || t[1] !== i || t[2] !== l ? (u = s.jsx(r("IGDSBox.react"), {
            margin: 4,
            position: "relative",
            children: s.jsx(r("IGDSButton.react"), {
                display: "block",
                isDisabled: l,
                isLoading: a,
                label: o("PolarisContentChallengeConstants").NEXT,
                onClick: i
            })
        }), t[0] = a, t[1] = i, t[2] = l, t[3] = u) : u = t[3], u
    }

    function v(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.captchaSet,
            a = e.inFlight,
            i = e.onClick,
            l;
        return t[0] !== n || t[1] !== a || t[2] !== i ? (l = s.jsx(r("IGDSBox.react"), {
            position: "relative",
            children: s.jsx(b, {
                captchaSet: n,
                inFlight: a,
                onClick: i
            })
        }), t[0] = n, t[1] = a, t[2] = i, t[3] = l) : l = t[3], l
    }

    function S(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.content,
            a = e.title,
            i;
        t[0] !== a ? (i = s.jsx(o("IGDSTextVariants.react").IGDSTextHeadline2, {
            textAlign: "center",
            children: a
        }), t[0] = a, t[1] = i) : i = t[1];
        var l;
        t[2] !== n ? (l = s.jsx(r("IGDSBox.react"), {
            paddingY: 6,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
                textAlign: "center",
                children: n
            })
        }), t[2] = n, t[3] = l) : l = t[3];
        var u;
        return t[4] !== i || t[5] !== l ? (u = s.jsxs(r("IGDSBox.react"), {
            marginTop: o("PolarisUA").isMobile() ? 8 : 4,
            paddingX: 4,
            paddingY: 3,
            position: "relative",
            children: [i, l]
        }), t[4] = i, t[5] = l, t[6] = u) : u = t[6], u
    }

    function R(e) {
        var t = o("react-compiler-runtime").c(11),
            n = e.actaPropagation,
            a = e.challengeName,
            i = e.codeAllowlisted,
            l = e.disableNumDaysRemaining;
        if (a === g) {
            var u;
            return t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = s.jsx(S, {
                content: o("PolarisRecaptchaChallengeConstants").GET_BACK_INTO_ACCOUNT_TEXT,
                title: o("PolarisRecaptchaChallengeConstants").RECAPTCHA_PAGE_TITLE
            }), t[0] = u) : u = t[0], u
        }
        if (a === h) {
            var c;
            return t[1] === Symbol.for("react.memo_cache_sentinel") ? (c = s.jsx(S, {
                content: o("PolarisRecaptchaChallengeConstants").GET_BACK_INTO_ACCOUNT_TEXT_FOR_WEB_LOGIN,
                title: o("PolarisRecaptchaChallengeConstants").RECAPTCHA_PAGE_TITLE
            }), t[1] = c) : c = t[1], c
        }
        if (a === y) {
            var d;
            return t[2] === Symbol.for("react.memo_cache_sentinel") ? (d = s.jsx(S, {
                content: o("PolarisRecaptchaChallengeConstants").GET_BACK_INTO_ACCOUNT_TEXT_FOR_WEB_LOGIN_WEAK_PASSWORD,
                title: o("PolarisRecaptchaChallengeConstants").RECAPTCHA_PAGE_TITLE
            }), t[2] = d) : d = t[2], d
        }
        if (a === C) {
            var m;
            return t[3] === Symbol.for("react.memo_cache_sentinel") ? (m = s.jsx(S, {
                content: o("PolarisRecaptchaChallengeConstants").RECAPTCHA_PAGE_SUBTITLE_FOR_IG_FRICTION_CHALLENGE,
                title: o("PolarisRecaptchaChallengeConstants").RECAPTCHA_PAGE_TITLE_FOR_IG_FRICTION_CHALLENGE
            }), t[3] = m) : m = t[3], m
        }
        if (i === !1 || n) {
            var p;
            return t[4] === Symbol.for("react.memo_cache_sentinel") ? (p = s.jsx(S, {
                content: o("PolarisRecaptchaChallengeConstants").GET_BACK_INTO_ACCOUNT_TEXT_FOR_DESTINED_DISABLE_USER,
                title: o("PolarisRecaptchaChallengeConstants").RECAPTCHA_PAGE_TITLE_FOR_DESTINED_DISABLE_USER
            }), t[4] = p) : p = t[4], p
        }
        var _;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (_ = s.jsx(o("IGDSTextVariants.react").IGDSTextHeadline2, {
            textAlign: "center",
            children: o("PolarisRecaptchaChallengeConstants").RECAPTCHA_PAGE_TITLE_DELAYED_DISABLE_VER
        }), t[5] = _) : _ = t[5];
        var f;
        t[6] === Symbol.for("react.memo_cache_sentinel") ? (f = s.jsx(r("IGDSBox.react"), {
            paddingY: 6,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
                textAlign: "center",
                children: o("PolarisRecaptchaChallengeConstants").UNUSUAL_ACTIVITY_TEXT
            })
        }), t[6] = f) : f = t[6];
        var b;
        t[7] !== l ? (b = o("PolarisRecaptchaChallengeConstants").buildGetBackIntoAccountTextDelayedDisabledVerFBT(l), t[7] = l, t[8] = b) : b = t[8];
        var v;
        return t[9] !== b ? (v = s.jsxs(r("IGDSBox.react"), {
            marginTop: o("PolarisUA").isMobile() ? 8 : 4,
            paddingX: 4,
            position: "relative",
            children: [_, f, s.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
                textAlign: "center",
                children: b
            })]
        }), t[9] = b, t[10] = v) : v = t[10], v
    }

    function L() {
        var e, t = o("react-compiler-runtime").c(78),
            n = o("PolarisReactRedux.react").useSelector(k),
            a = n.challenge,
            i = n.requestInFlight,
            l, u, c, g, h, y, C, S, L, I;
        if (t[0] !== (a == null ? void 0 : a.challengeType) || t[1] !== (a == null ? void 0 : a.challenge_context) || t[2] !== (a == null ? void 0 : a.errors) || t[3] !== (a == null ? void 0 : a.fields) || t[4] !== (a == null || (e = a.navigation) == null ? void 0 : e.forward)) {
            var T, D, x = r("nullthrows")(a == null ? void 0 : a.fields);
            l = !!r("nullthrows")(x.acta_propagation);
            var $ = a == null ? void 0 : a.challenge_context,
                P;
            t[15] !== $ ? (P = r("nullthrows")($), t[15] = $, t[16] = P) : P = t[16], c = P, u = r("nullthrows")(x.challenge_name), g = !!r("nullthrows")(x.code_whitelisted), h = Number(r("nullthrows")(x.disable_num_days_remaining)), y = a == null ? void 0 : a.errors;
            var N = a == null || (T = a.navigation) == null ? void 0 : T.forward,
                M;
            t[17] !== N ? (M = r("nullthrows")(N), t[17] = N, t[18] = M) : M = t[18], C = M, S = !!r("nullthrows")(x.recaptcha_bypass);
            var w = a == null ? void 0 : a.challengeType,
                A;
            t[19] !== w ? (A = r("nullthrows")(w), t[19] = w, t[20] = A) : A = t[20], L = A, I = r("nullthrows")(x.user_id), t[0] = a == null ? void 0 : a.challengeType, t[1] = a == null ? void 0 : a.challenge_context, t[2] = a == null ? void 0 : a.errors, t[3] = a == null ? void 0 : a.fields, t[4] = a == null || (D = a.navigation) == null ? void 0 : D.forward, t[5] = l, t[6] = u, t[7] = c, t[8] = g, t[9] = h, t[10] = y, t[11] = C, t[12] = S, t[13] = L, t[14] = I
        } else l = t[5], u = t[6], c = t[7], g = t[8], h = t[9], y = t[10], C = t[11], S = t[12], L = t[13], I = t[14];
        var F = I,
            O = m(!1),
            B = O[0],
            W = O[1],
            q = m(""),
            U = q[0],
            V = q[1],
            H = m(!1),
            G = H[0],
            z = H[1],
            j = m(!1),
            K = j[0],
            Q = j[1],
            X = m(!1),
            Y = X[0],
            J = X[1],
            Z = o("usePolarisChallengeDispatch").usePolarisChallengeDispatch(),
            ee;
        t[21] !== Y || t[22] !== L || t[23] !== F ? (ee = function(t) {
            Y || (r("PolarisUfixIGChallengeButtonFalcoEvent").log("", F, _, f, L, "complete_recaptcha", null), J(!0)), W(!0), V(t)
        }, t[21] = Y, t[22] = L, t[23] = F, t[24] = ee) : ee = t[24];
        var te = ee,
            ne, re;
        t[25] !== te || t[26] !== S ? (ne = function() {
            S && te("a")
        }, re = [te, S], t[25] = te, t[26] = S, t[27] = ne, t[28] = re) : (ne = t[27], re = t[28]), d(ne, re);
        var oe;
        t[29] !== c || t[30] !== h || t[31] !== Z || t[32] !== C || t[33] !== U || t[34] !== L || t[35] !== F ? (oe = function() {
            r("PolarisUfixIGChallengeNavigationFalcoEvent").log("", F, _, f, L, "next", null, JSON.stringify({
                disableNumDaysRemaining: h
            })), z(!1), Z(o("PolarisChallengeActions").proceedChallenge(C, L, {
                challenge_context: r("nullthrows")(c),
                "g-recaptcha-response": U
            }))
        }, t[29] = c, t[30] = h, t[31] = Z, t[32] = C, t[33] = U, t[34] = L, t[35] = F, t[36] = oe) : oe = t[36];
        var ae = oe,
            ie = E,
            le;
        t[37] !== y || t[38] !== G || t[39] !== L || t[40] !== F ? (le = function() {
            return !G && y && y.length > 0 && (r("PolarisUfixIGChallengeNavigationFalcoEvent").log("", F, _, f, L, "next", JSON.stringify(y), null), z(!0)), y ? s.jsx(r("IGDSBox.react"), {
                marginTop: 5,
                position: "relative",
                children: s.jsx(r("IGDSText.react"), {
                    color: "errorOrDestructive",
                    children: y[0]
                })
            }) : null
        }, t[37] = y, t[38] = G, t[39] = L, t[40] = F, t[41] = le) : le = t[41];
        var se = le,
            ue;
        t[42] !== te || t[43] !== K || t[44] !== S || t[45] !== L || t[46] !== F ? (ue = function() {
            return K || (r("PolarisUfixIGChallengeStartFlowFalcoEvent").log("", F, _, f, L), Q(!0)), S ? null : s.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                marginTop: 6,
                position: "relative",
                children: s.jsx(r("PolarisRecaptcha"), {
                    onChange: te
                })
            })
        }, t[42] = te, t[43] = K, t[44] = S, t[45] = L, t[46] = F, t[47] = ue) : ue = t[47];
        var ce = ue,
            de;
        t[48] !== B || t[49] !== ae || t[50] !== i ? (de = s.jsx(b, {
            captchaSet: B,
            inFlight: i,
            onClick: ae
        }), t[48] = B, t[49] = ae, t[50] = i, t[51] = de) : de = t[51];
        var me;
        t[52] === Symbol.for("react.memo_cache_sentinel") ? (me = s.jsx(r("PolarisPageMetadata.react"), {
            id: p,
            title: o("PolarisRecaptchaChallengeConstants").RECAPTCHA_PAGE_TITLE
        }), t[52] = me) : me = t[52];
        var pe;
        t[53] !== l || t[54] !== u || t[55] !== g || t[56] !== h ? (pe = s.jsx(R, {
            actaPropagation: l,
            challengeName: u,
            codeAllowlisted: g,
            disableNumDaysRemaining: h
        }), t[53] = l, t[54] = u, t[55] = g, t[56] = h, t[57] = pe) : pe = t[57];
        var _e;
        t[58] !== ce ? (_e = ce(), t[58] = ce, t[59] = _e) : _e = t[59];
        var fe;
        t[60] !== se ? (fe = se(), t[60] = se, t[61] = fe) : fe = t[61];
        var ge;
        t[62] !== l ? (ge = ie(l), t[62] = l, t[63] = ge) : ge = t[63];
        var he;
        t[64] !== B || t[65] !== ae || t[66] !== i ? (he = o("PolarisUA").isMobile() && s.jsx(v, {
            captchaSet: B,
            inFlight: i,
            onClick: ae
        }), t[64] = B, t[65] = ae, t[66] = i, t[67] = he) : he = t[67];
        var ye;
        t[68] !== _e || t[69] !== fe || t[70] !== ge || t[71] !== he || t[72] !== pe ? (ye = s.jsxs(r("IGDSBox.react"), {
            direction: "column",
            flex: "grow",
            marginBottom: 4,
            position: "relative",
            children: [pe, _e, fe, ge, he]
        }), t[68] = _e, t[69] = fe, t[70] = ge, t[71] = he, t[72] = pe, t[73] = ye) : ye = t[73];
        var Ce;
        return t[74] !== L || t[75] !== ye || t[76] !== de ? (Ce = s.jsxs(r("PolarisChallengeShell.react"), {
            customizedButton: de,
            hideLanguageSwitcher: !0,
            hideSwitchAccountsButton: !0,
            showDesktopNavLogoutLink: !0,
            showMobileLogoutButton: !0,
            step: L,
            children: [me, ye]
        }), t[74] = L, t[75] = ye, t[76] = de, t[77] = Ce) : Ce = t[77], Ce
    }

    function E(e) {
        return e ? s.jsx(r("IGDSBox.react"), {
            marginEnd: 4,
            marginStart: 4,
            marginTop: 4,
            paddingY: 3,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
                color: "secondaryText",
                children: o("PolarisRecaptchaChallengeConstants").RECAPTCHA_MOBILE_NUMBER_USAGE_FOOTNOTE
            })
        }) : null
    }

    function k(e) {
        return e.challenge
    }
    l.default = L
}), 98)
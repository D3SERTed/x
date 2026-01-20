__d("PolarisVerifySMSCode.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisIGCoreButton.react", "PolarisIGCoreLabeledTextInput", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisUA", "PolarisVerifySMSCodeConstants", "nullthrows", "react", "react-compiler-runtime", "usePolarisChallengeDispatch"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useState,
        d = "emailConfirmationCliff",
        m = s._( /*BTDS*/ "Confirmation Sent"),
        p = s._( /*BTDS*/ "Submit");

    function _() {
        var e = o("react-compiler-runtime").c(61),
            t = o("PolarisReactRedux.react").useSelector(f),
            n = t.challenge,
            a = t.requestInFlight,
            i, l, _, g, h, y, C;
        if (e[0] !== (n == null ? void 0 : n.challenge_context) || e[1] !== (n == null ? void 0 : n.errors) || e[2] !== (n == null ? void 0 : n.fields) || e[3] !== (n == null ? void 0 : n.navigation)) {
            var b = r("nullthrows")(n == null ? void 0 : n.fields),
                v = r("nullthrows")(n == null ? void 0 : n.navigation);
            i = v.back;
            var S = n == null ? void 0 : n.challenge_context,
                R;
            e[11] !== S ? (R = r("nullthrows")(S), e[11] = S, e[12] = R) : R = e[12], l = R, _ = Number(r("nullthrows")(b.resend_delay)) * 1e3, g = n == null ? void 0 : n.errors, h = r("nullthrows")(v.forward), y = r("nullthrows")(b.phone_number_preview), C = r("nullthrows")(v.replay), e[0] = n == null ? void 0 : n.challenge_context, e[1] = n == null ? void 0 : n.errors, e[2] = n == null ? void 0 : n.fields, e[3] = n == null ? void 0 : n.navigation, e[4] = i, e[5] = l, e[6] = _, e[7] = g, e[8] = h, e[9] = y, e[10] = C
        } else i = e[4], l = e[5], _ = e[6], g = e[7], h = e[8], y = e[9], C = e[10];
        var L = C,
            E = n == null ? void 0 : n.challengeType,
            k;
        e[13] !== E ? (k = r("nullthrows")(E), e[13] = E, e[14] = k) : k = e[14];
        var I = k,
            T = o("usePolarisChallengeDispatch").usePolarisChallengeDispatch(),
            D = c(""),
            x = D[0],
            $ = D[1],
            P;
        e[15] !== i || e[16] !== l || e[17] !== T ? (P = function() {
            T(o("PolarisChallengeActions").resetChallenge(r("nullthrows")(i), {
                challenge_context: l
            }))
        }, e[15] = i, e[16] = l, e[17] = T, e[18] = P) : P = e[18];
        var N = P,
            M;
        e[19] !== l || e[20] !== T || e[21] !== h || e[22] !== x || e[23] !== I ? (M = function() {
            T(o("PolarisChallengeActions").proceedChallenge(h, I, {
                challenge_context: l,
                security_code: x
            }))
        }, e[19] = l, e[20] = T, e[21] = h, e[22] = x, e[23] = I, e[24] = M) : M = e[24];
        var w = M,
            A;
        e[25] !== l || e[26] !== _ || e[27] !== T || e[28] !== L ? (A = function() {
            T(o("PolarisChallengeActions").replayChallenge(L, _, void 0, {
                challenge_context: l
            }))
        }, e[25] = l, e[26] = _, e[27] = T, e[28] = L, e[29] = A) : A = e[29];
        var F = A,
            O;
        e[30] === Symbol.for("react.memo_cache_sentinel") ? (O = function(t) {
            $(t.target.value)
        }, e[30] = O) : O = e[30];
        var B = O,
            W;
        e[31] === Symbol.for("react.memo_cache_sentinel") ? (W = u.jsx(r("PolarisPageMetadata.react"), {
            id: d,
            title: m
        }), e[31] = W) : W = e[31];
        var q;
        e[32] === Symbol.for("react.memo_cache_sentinel") ? (q = u.jsx(r("IGDSBox.react"), {
            marginTop: 8,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextTitle, {
                textAlign: "center",
                children: m
            })
        }), e[32] = q) : q = e[32];
        var U;
        e[33] !== y ? (U = u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                textAlign: "center",
                children: s._( /*BTDS*/ "Enter the code we sent to your number ending in {lastFourDigits} .", [s._param("lastFourDigits", u.jsx(r("IGDSText.react"), {
                    weight: "semibold",
                    children: y
                }))])
            })
        }), e[33] = y, e[34] = U) : U = e[34];
        var V;
        e[35] === Symbol.for("react.memo_cache_sentinel") ? (V = s._( /*BTDS*/ "Enter Code"), e[35] = V) : V = e[35];
        var H;
        e[36] !== x ? (H = u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreLabeledTextInput"), {
                autoComplete: "tel",
                name: "tel",
                onChange: B,
                placeholder: V,
                type: "tel",
                value: x
            })
        }), e[36] = x, e[37] = H) : H = e[37];
        var G;
        e[38] !== w || e[39] !== a ? (G = u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("IGDSButton.react"), {
                display: "block",
                isLoading: a,
                label: p,
                onClick: w,
                size: "large"
            })
        }), e[38] = w, e[39] = a, e[40] = G) : G = e[40];
        var z;
        e[41] === Symbol.for("react.memo_cache_sentinel") ? (z = u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            color: "primaryButton",
            children: o("PolarisVerifySMSCodeConstants").GET_A_NEW_CODE_TEXT
        }), e[41] = z) : z = e[41];
        var j;
        e[42] !== F || e[43] !== a ? (j = u.jsx(r("PolarisIGCoreButton.react"), {
            borderless: !0,
            disabled: a,
            onClick: F,
            children: z
        }), e[42] = F, e[43] = a, e[44] = j) : j = e[44];
        var K;
        e[45] !== N ? (K = o("PolarisUA").isMobile() === !1 && u.jsxs(u.Fragment, {
            children: [u.jsx(r("IGDSBox.react"), {
                paddingX: 2,
                position: "relative",
                children: u.jsx(r("IGDSText.react"), {
                    color: "secondaryText",
                    children: "| "
                })
            }), u.jsx(r("PolarisIGCoreButton.react"), {
                borderless: !0,
                onClick: N,
                children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "primaryButton",
                    children: o("PolarisVerifySMSCodeConstants").UPDATE_MOBILE_NUMBER_TEXT
                })
            })]
        }), e[45] = N, e[46] = K) : K = e[46];
        var Q;
        e[47] !== j || e[48] !== K ? (Q = u.jsxs(r("IGDSBox.react"), {
            direction: "row",
            justifyContent: "center",
            marginTop: 5,
            position: "relative",
            children: [j, K]
        }), e[47] = j, e[48] = K, e[49] = Q) : Q = e[49];
        var X;
        e[50] !== g ? (X = g && u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                color: "errorOrDestructive",
                children: g[0]
            })
        }), e[50] = g, e[51] = X) : X = e[51];
        var Y;
        e[52] !== H || e[53] !== G || e[54] !== Q || e[55] !== X || e[56] !== U ? (Y = u.jsxs(r("IGDSBox.react"), {
            marginBottom: 5,
            marginEnd: 5,
            marginStart: 5,
            position: "relative",
            children: [q, U, H, G, Q, X]
        }), e[52] = H, e[53] = G, e[54] = Q, e[55] = X, e[56] = U, e[57] = Y) : Y = e[57];
        var J;
        return e[58] !== I || e[59] !== Y ? (J = u.jsxs(r("PolarisChallengeShell.react"), {
            hideSwitchAccountsButton: !0,
            showDesktopNavLogoutLink: !0,
            showMobileLogoutButton: !0,
            step: I,
            children: [W, Y]
        }), e[58] = I, e[59] = Y, e[60] = J) : J = e[60], J
    }

    function f(e) {
        return e.challenge
    }
    l.default = _
}), 226)
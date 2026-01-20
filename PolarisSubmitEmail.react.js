__d("PolarisSubmitEmail.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisChallengeStrings", "PolarisIGCoreLabeledTextInput", "PolarisPageMetadata.react", "PolarisReactRedux.react", "nullthrows", "react", "react-compiler-runtime", "usePolarisChallengeDispatch"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useState,
        d = "emailConfirmationCliff",
        m = s._( /*BTDS*/ "Enter New Email Address");

    function p() {
        var e, t, n = o("react-compiler-runtime").c(30),
            a = o("PolarisReactRedux.react").useSelector(_),
            i = a.challenge,
            l = a.requestInFlight,
            p = i == null ? void 0 : i.errors,
            f = i == null || (e = i.navigation) == null ? void 0 : e.forward,
            g;
        n[0] !== f ? (g = r("nullthrows")(f), n[0] = f, n[1] = g) : g = n[1];
        var h = g,
            y = i == null ? void 0 : i.challengeType,
            C;
        n[2] !== y ? (C = r("nullthrows")(y), n[2] = y, n[3] = C) : C = n[3];
        var b = C,
            v = i == null || (t = i.fields) == null ? void 0 : t.email,
            S;
        n[4] !== v ? (S = r("nullthrows")(v), n[4] = v, n[5] = S) : S = n[5];
        var R = S,
            L = c(R),
            E = L[0],
            k = L[1],
            I = o("usePolarisChallengeDispatch").usePolarisChallengeDispatch(),
            T;
        n[6] !== I || n[7] !== E || n[8] !== h || n[9] !== b ? (T = function() {
            I(o("PolarisChallengeActions").proceedChallenge(h, b, {
                email: E
            }, {
                text: o("PolarisChallengeStrings").EMAIL_SENT
            }))
        }, n[6] = I, n[7] = E, n[8] = h, n[9] = b, n[10] = T) : T = n[10];
        var D = T,
            x;
        n[11] === Symbol.for("react.memo_cache_sentinel") ? (x = function(t) {
            k(t.target.value)
        }, n[11] = x) : x = n[11];
        var $ = x,
            P;
        n[12] === Symbol.for("react.memo_cache_sentinel") ? (P = u.jsx(r("PolarisPageMetadata.react"), {
            id: d,
            title: m
        }), n[12] = P) : P = n[12];
        var N;
        n[13] === Symbol.for("react.memo_cache_sentinel") ? (N = u.jsx(r("IGDSBox.react"), {
            marginTop: 8,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextTitle, {
                textAlign: "center",
                children: m
            })
        }), n[13] = N) : N = n[13];
        var M;
        n[14] === Symbol.for("react.memo_cache_sentinel") ? (M = s._( /*BTDS*/ "Email"), n[14] = M) : M = n[14];
        var w;
        n[15] !== E ? (w = u.jsx(r("IGDSBox.react"), {
            marginTop: 10,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreLabeledTextInput"), {
                name: "email",
                onChange: $,
                placeholder: M,
                value: E
            })
        }), n[15] = E, n[16] = w) : w = n[16];
        var A;
        n[17] === Symbol.for("react.memo_cache_sentinel") ? (A = s._( /*BTDS*/ "Send Confirmation"), n[17] = A) : A = n[17];
        var F;
        n[18] !== D || n[19] !== l ? (F = u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("IGDSButton.react"), {
                display: "block",
                isLoading: l,
                label: A,
                onClick: D,
                size: "large"
            })
        }), n[18] = D, n[19] = l, n[20] = F) : F = n[20];
        var O;
        n[21] !== p ? (O = p != null && p.length > 0 && u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                color: "errorOrDestructive",
                children: p[0]
            })
        }), n[21] = p, n[22] = O) : O = n[22];
        var B;
        n[23] !== w || n[24] !== F || n[25] !== O ? (B = u.jsxs(r("IGDSBox.react"), {
            marginBottom: 5,
            marginEnd: 5,
            marginStart: 5,
            position: "relative",
            children: [N, w, F, O]
        }), n[23] = w, n[24] = F, n[25] = O, n[26] = B) : B = n[26];
        var W;
        return n[27] !== b || n[28] !== B ? (W = u.jsxs(r("PolarisChallengeShell.react"), {
            step: b,
            children: [P, B]
        }), n[27] = b, n[28] = B, n[29] = W) : W = n[29], W
    }

    function _(e) {
        return e.challenge
    }
    l.default = p
}), 226)
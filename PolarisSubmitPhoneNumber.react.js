__d("PolarisSubmitPhoneNumber.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisIGCoreLabeledTextInput", "PolarisPageMetadata.react", "PolarisReactRedux.react", "nullthrows", "react", "react-compiler-runtime", "usePolarisChallengeDispatch"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useState,
        d = "emailConfirmationCliff",
        m = s._( /*BTDS*/ "Add phone number to get back into Instagram");

    function p() {
        var e, t = o("react-compiler-runtime").c(34),
            n = o("PolarisReactRedux.react").useSelector(_),
            a = n.challenge,
            i = n.requestInFlight,
            l = a == null ? void 0 : a.fields,
            p;
        t[0] !== l ? (p = r("nullthrows")(l), t[0] = l, t[1] = p) : p = t[1];
        var f = p.phone_number,
            g = a == null ? void 0 : a.challengeType,
            h;
        t[2] !== g ? (h = r("nullthrows")(g), t[2] = g, t[3] = h) : h = t[3];
        var y = h,
            C = a == null || (e = a.navigation) == null ? void 0 : e.forward,
            b;
        t[4] !== C ? (b = r("nullthrows")(C), t[4] = C, t[5] = b) : b = t[5];
        var v = b,
            S = f !== "None" ? f : "",
            R = a == null ? void 0 : a.errors,
            L = a == null ? void 0 : a.challenge_context,
            E;
        t[6] !== L ? (E = r("nullthrows")(L), t[6] = L, t[7] = E) : E = t[7];
        var k = E,
            I = c(S),
            T = I[0],
            D = I[1],
            x = o("usePolarisChallengeDispatch").usePolarisChallengeDispatch(),
            $;
        t[8] !== k || t[9] !== x || t[10] !== v || t[11] !== T || t[12] !== y ? ($ = function() {
            x(o("PolarisChallengeActions").proceedChallenge(v, y, {
                challenge_context: k,
                phone_number: T
            }))
        }, t[8] = k, t[9] = x, t[10] = v, t[11] = T, t[12] = y, t[13] = $) : $ = t[13];
        var P = $,
            N;
        t[14] === Symbol.for("react.memo_cache_sentinel") ? (N = function(t) {
            D(t.target.value)
        }, t[14] = N) : N = t[14];
        var M = N,
            w;
        t[15] === Symbol.for("react.memo_cache_sentinel") ? (w = u.jsx(r("PolarisPageMetadata.react"), {
            id: d,
            title: m
        }), t[15] = w) : w = t[15];
        var A;
        t[16] === Symbol.for("react.memo_cache_sentinel") ? (A = u.jsx(r("IGDSBox.react"), {
            marginTop: 8,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextTitle, {
                textAlign: "center",
                children: m
            })
        }), t[16] = A) : A = t[16];
        var F;
        t[17] === Symbol.for("react.memo_cache_sentinel") ? (F = u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                textAlign: "center",
                children: s._( /*BTDS*/ "We will send a confirmation code via SMS to your phone.")
            })
        }), t[17] = F) : F = t[17];
        var O;
        t[18] === Symbol.for("react.memo_cache_sentinel") ? (O = s._( /*BTDS*/ "Phone number"), t[18] = O) : O = t[18];
        var B;
        t[19] !== T ? (B = u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreLabeledTextInput"), {
                autoComplete: "tel",
                name: "te;",
                onChange: M,
                placeholder: O,
                type: "tel",
                value: T
            })
        }), t[19] = T, t[20] = B) : B = t[20];
        var W;
        t[21] === Symbol.for("react.memo_cache_sentinel") ? (W = s._( /*BTDS*/ "Send Confirmation"), t[21] = W) : W = t[21];
        var q;
        t[22] !== P || t[23] !== i ? (q = u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("IGDSButton.react"), {
                display: "block",
                isLoading: i,
                label: W,
                onClick: P,
                size: "large"
            })
        }), t[22] = P, t[23] = i, t[24] = q) : q = t[24];
        var U;
        t[25] !== R ? (U = R && u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                color: "errorOrDestructive",
                children: R[0]
            })
        }), t[25] = R, t[26] = U) : U = t[26];
        var V;
        t[27] !== B || t[28] !== q || t[29] !== U ? (V = u.jsxs(r("IGDSBox.react"), {
            marginBottom: 5,
            marginEnd: 5,
            marginStart: 5,
            position: "relative",
            children: [A, F, B, q, U]
        }), t[27] = B, t[28] = q, t[29] = U, t[30] = V) : V = t[30];
        var H;
        return t[31] !== y || t[32] !== V ? (H = u.jsxs(r("PolarisChallengeShell.react"), {
            hideSwitchAccountsButton: !0,
            showDesktopNavLogoutLink: !0,
            showMobileLogoutButton: !0,
            step: y,
            children: [w, V]
        }), t[31] = y, t[32] = V, t[33] = H) : H = t[33], H
    }

    function _(e) {
        return e.challenge
    }
    l.default = p
}), 226)
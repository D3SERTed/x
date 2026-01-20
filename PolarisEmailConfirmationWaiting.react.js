__d("PolarisEmailConfirmationWaiting.react", ["fbt", "IGDSBox.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisPageMetadata.react", "PolarisReactRedux.react", "nullthrows", "react", "react-compiler-runtime", "usePolarisChallengeDispatch"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = "emailConfirmationCliff",
        d = s._( /*BTDS*/ "Confirmation sent");

    function m() {
        var e, t, n = o("react-compiler-runtime").c(23),
            a = o("PolarisReactRedux.react").useSelector(p),
            i = a.challenge,
            l = i == null || (e = i.navigation) == null ? void 0 : e.back,
            m;
        n[0] !== l ? (m = r("nullthrows")(l), n[0] = l, n[1] = m) : m = n[1];
        var _ = m,
            f = i == null || (t = i.fields) == null ? void 0 : t.email,
            g;
        n[2] !== f ? (g = r("nullthrows")(f), n[2] = f, n[3] = g) : g = n[3];
        var h = g,
            y = i == null ? void 0 : i.challengeType,
            C;
        n[4] !== y ? (C = r("nullthrows")(y), n[4] = y, n[5] = C) : C = n[5];
        var b = C,
            v = o("usePolarisChallengeDispatch").usePolarisChallengeDispatch(),
            S;
        n[6] !== _ || n[7] !== v ? (S = function() {
            v(o("PolarisChallengeActions").resetChallenge(_))
        }, n[6] = _, n[7] = v, n[8] = S) : S = n[8];
        var R = S,
            L;
        n[9] === Symbol.for("react.memo_cache_sentinel") ? (L = u.jsx(r("PolarisPageMetadata.react"), {
            id: c,
            title: d
        }), n[9] = L) : L = n[9];
        var E;
        n[10] === Symbol.for("react.memo_cache_sentinel") ? (E = u.jsx(r("IGDSBox.react"), {
            marginTop: 8,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextTitle, {
                textAlign: "center",
                children: d
            })
        }), n[10] = E) : E = n[10];
        var k;
        n[11] !== h ? (k = u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                textAlign: "center",
                children: s._( /*BTDS*/ "Follow the link in the email we sent to {email} to confirm your email address and get access to your Instagram account.", [s._param("email", u.jsx(r("IGDSText.react"), {
                    weight: "semibold",
                    children: h
                }))])
            })
        }), n[11] = h, n[12] = k) : k = n[12];
        var I;
        if (n[13] !== R) {
            var T;
            n[15] === Symbol.for("react.memo_cache_sentinel") ? (T = {
                className: "x173jzuc xjypj1w x1ypdohk x1j1kfis xwhw2v2 x1wr5zgu"
            }, n[15] = T) : T = n[15];
            var D;
            n[16] === Symbol.for("react.memo_cache_sentinel") ? (D = s._( /*BTDS*/ "change your email address or resend confirmation"), n[16] = D) : D = n[16], I = u.jsx(r("IGDSBox.react"), {
                marginTop: 5,
                position: "relative",
                children: u.jsx(r("IGDSText.react"), {
                    textAlign: "center",
                    children: s._( /*BTDS*/ "You can also {change_or_resend_link}", [s._param("change_or_resend_link", u.jsx("button", babelHelpers.extends({}, T, {
                        onClick: R,
                        tabIndex: 0,
                        children: D
                    })))])
                })
            }), n[13] = R, n[14] = I
        } else I = n[14];
        var x;
        n[17] !== I || n[18] !== k ? (x = u.jsxs(r("IGDSBox.react"), {
            marginBottom: 5,
            marginEnd: 5,
            marginStart: 5,
            position: "relative",
            children: [E, k, I]
        }), n[17] = I, n[18] = k, n[19] = x) : x = n[19];
        var $;
        return n[20] !== b || n[21] !== x ? ($ = u.jsxs(r("PolarisChallengeShell.react"), {
            step: b,
            children: [L, x]
        }), n[20] = b, n[21] = x, n[22] = $) : $ = n[22], $
    }

    function p(e) {
        return e.challenge
    }
    l.default = m
}), 226)
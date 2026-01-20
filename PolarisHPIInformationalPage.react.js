__d("PolarisHPIInformationalPage.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisChallengeActions", "PolarisChallengeConstants", "PolarisChallengeShell.react", "PolarisContentChallengeConstants", "PolarisExternalLink.react", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisUA", "PolarisUserAvatar.react", "nullthrows", "polarisFormatDate", "react", "react-compiler-runtime", "usePolarisChallengeDispatch"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = "hpiInformationalPage",
        d = u.jsx(r("PolarisExternalLink.react"), {
            href: o("PolarisChallengeConstants").hpiCommunityGuidelineUrl,
            children: s._( /*BTDS*/ "Learn more")
        }),
        m = s._( /*BTDS*/ "Profile update"),
        p = s._( /*BTDS*/ "Keeping Our Community Authentic"),
        _ = 85;

    function f() {
        var e, t, n, a = o("react-compiler-runtime").c(34),
            i = o("PolarisReactRedux.react").useSelector(g),
            l = i.challenge,
            f = i.requestInFlight,
            h = Number(l == null || (e = l.fields) == null ? void 0 : e.disable_timestamp),
            y = l == null ? void 0 : l.errors,
            C = l == null || (t = l.navigation) == null ? void 0 : t.forward,
            b;
        a[0] !== C ? (b = r("nullthrows")(C), a[0] = C, a[1] = b) : b = a[1];
        var v = b,
            S = l == null || (n = l.fields) == null ? void 0 : n.profile_pic_url,
            R = l == null ? void 0 : l.challengeType,
            L;
        a[2] !== R ? (L = r("nullthrows")(R), a[2] = R, a[3] = L) : L = a[3];
        var E = L,
            k = o("usePolarisChallengeDispatch").usePolarisChallengeDispatch(),
            I;
        a[4] !== k || a[5] !== v || a[6] !== E ? (I = function() {
            k(o("PolarisChallengeActions").proceedChallenge(v, E, {}))
        }, a[4] = k, a[5] = v, a[6] = E, a[7] = I) : I = a[7];
        var T = I,
            D;
        a[8] !== T || a[9] !== f ? (D = function() {
            return u.jsx(r("IGDSBox.react"), {
                position: "relative",
                width: "100%",
                children: u.jsx(r("IGDSBox.react"), {
                    margin: 4,
                    position: "relative",
                    children: u.jsx(r("IGDSButton.react"), {
                        display: "block",
                        isDisabled: f,
                        isLoading: f,
                        label: o("PolarisContentChallengeConstants").NEXT,
                        onClick: T,
                        size: "large"
                    })
                })
            })
        }, a[8] = T, a[9] = f, a[10] = D) : D = a[10];
        var x = D,
            $;
        a[11] !== h ? ($ = function() {
            return u.jsxs(r("IGDSBox.react"), {
                marginEnd: 4,
                marginStart: 4,
                paddingY: 4,
                position: "relative",
                children: [u.jsx(r("IGDSBox.react"), {
                    marginBottom: 4,
                    position: "relative",
                    children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                        color: "secondaryText",
                        textAlign: "center",
                        zeroMargin: !0,
                        children: s._( /*BTDS*/ "It looks like your account could be confused with another verified account. You need to add info to your profile so people don't mistake you for the brand, celebrity or organization they're looking for.")
                    })
                }), u.jsx(r("IGDSBox.react"), {
                    marginBottom: 4,
                    position: "relative",
                    children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                        color: "secondaryText",
                        textAlign: "center",
                        zeroMargin: !0,
                        children: s._( /*BTDS*/ "Update your profile before {time their account will be disabled} , or your account will be disabled for violating our Community Guidelines. {learn more link} about our impersonation policy.", [s._param("time their account will be disabled", r("polarisFormatDate")(h, "F d, Y")), s._param("learn more link", d)])
                    })
                })]
            })
        }, a[11] = h, a[12] = $) : $ = a[12];
        var P = $,
            N;
        a[13] !== S ? (N = S != null && S !== "" && u.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            children: u.jsx(r("PolarisUserAvatar.react"), {
                isLink: !1,
                profilePictureUrl: S,
                size: _
            })
        }), a[13] = S, a[14] = N) : N = a[14];
        var M;
        a[15] === Symbol.for("react.memo_cache_sentinel") ? (M = u.jsx(r("IGDSBox.react"), {
            marginEnd: 4,
            marginStart: 4,
            marginTop: 4,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextTitle, {
                textAlign: "center",
                children: p
            })
        }), a[15] = M) : M = a[15];
        var w;
        a[16] !== P ? (w = P(), a[16] = P, a[17] = w) : w = a[17];
        var A;
        a[18] !== y ? (A = y != null && y.length > 0 && u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                color: "errorOrDestructive",
                children: y[0]
            })
        }), a[18] = y, a[19] = A) : A = a[19];
        var F;
        a[20] !== x ? (F = o("PolarisUA").isMobile() && u.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            border: !0,
            bottom: !0,
            color: "primaryBackground",
            direction: "column",
            justifyContent: "center",
            left: !0,
            position: "fixed",
            right: !0,
            width: "100%",
            children: x()
        }), a[20] = x, a[21] = F) : F = a[21];
        var O;
        a[22] !== A || a[23] !== F || a[24] !== N || a[25] !== w ? (O = u.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 4,
            marginTop: 8,
            paddingY: 12,
            position: "relative",
            children: [N, M, w, A, F]
        }), a[22] = A, a[23] = F, a[24] = N, a[25] = w, a[26] = O) : O = a[26];
        var B = O,
            W;
        a[27] !== x ? (W = x(), a[27] = x, a[28] = W) : W = a[28];
        var q;
        a[29] === Symbol.for("react.memo_cache_sentinel") ? (q = u.jsx(r("PolarisPageMetadata.react"), {
            id: c,
            title: m
        }), a[29] = q) : q = a[29];
        var U;
        return a[30] !== B || a[31] !== E || a[32] !== W ? (U = u.jsxs(r("PolarisChallengeShell.react"), {
            customizedButton: W,
            headerText: m,
            hideLanguageSwitcher: !0,
            hideSwitchAccountsButton: !0,
            step: E,
            children: [q, B]
        }), a[30] = B, a[31] = E, a[32] = W, a[33] = U) : U = a[33], U
    }

    function g(e) {
        return e.challenge
    }
    l.default = f
}), 226)
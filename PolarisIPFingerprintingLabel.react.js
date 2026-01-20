__d("PolarisIPFingerprintingLabel.react", ["IGDSBox.react", "IGDSIconButton.react", "IGDSText.react", "IGDSXPanoFilledIcon.react", "PolarisConsentQEHelpers", "PolarisConsentStrings.react", "PolarisGenericStrings", "PolarisLoggedOutCtaImpressionLogger", "PolarisReactRedux.react", "PolarisUA", "react", "react-compiler-runtime", "usePolarisAnalyticsContext", "usePolarisFingerprintingDisclosureSeen", "usePolarisIsSmallScreen", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useEffect,
        m = u.useState,
        p = "xkha0be-B",
        _ = {
            bottomLabel: {
                alignItems: "x6s0dn4",
                borderTopColor: "x1yvgwvq",
                borderTopStyle: "x13fuv20",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                bottom: "x1ey2m1c",
                color: null,
                display: "x78zum5",
                height: null,
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                position: "xixxii4",
                width: "xn9wirt",
                $$css: !0
            },
            bottomLabelMobile: {
                bottom: "xvivwo0",
                boxShadow: "x1lbqghf",
                $$css: !0
            },
            bottomLabelReels: {
                bottom: "x1ey2m1c",
                boxShadow: "x1lbqghf",
                position: "x10l6tqk",
                zIndex: "x11uqc5h",
                $$css: !0
            },
            dismiss: {
                animationDuration: "x5hsz1j",
                animationFillMode: "x10e4vud",
                animationIterationCount: "x1v7wizp",
                animationName: "x176a6me",
                animationTimingFunction: "xa3vuyk",
                opacity: "x1hc1fzr",
                $$css: !0
            },
            hideBottomNavBar: {
                bottom: "x1ey2m1c",
                $$css: !0
            },
            icon: {
                order: "x1g77sc7",
                paddingBottom: "x1120s5i",
                paddingInlineEnd: "xpdmqnj",
                paddingInlineStart: "x1g0dm76",
                paddingTop: "x1nn3v0j",
                $$css: !0
            },
            iconMobile: {
                display: "x78zum5",
                order: "x9ek82g",
                paddingTop: "xexx8yu",
                paddingInlineStart: "x1c1uobl",
                paddingBottom: "xsag5q8",
                paddingInlineEnd: "x11lfxj5",
                $$css: !0
            },
            overlay: {
                display: "x78zum5",
                position: "x1n2onr6",
                zIndex: "x11uqc5h",
                $$css: !0
            },
            topLabel: {
                alignItems: "x6s0dn4",
                color: null,
                display: "x78zum5",
                height: null,
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                position: "xixxii4",
                width: "xn9wirt",
                $$css: !0
            },
            topLabelDesktop: {
                borderBottomColor: "x1ixjvfu",
                borderBottomStyle: "x1q0q8m5",
                borderBottomWidth: "xso031l",
                top: "x1w1tb2m",
                $$css: !0
            },
            topLabelMobile: {
                boxShadow: "x6mtgcd",
                $$css: !0
            }
        },
        f = "ip_fingerprinting_label";

    function g(e) {
        var t = o("react-compiler-runtime").c(40),
            n = e.shouldHaveDisclosureOnTop,
            a = e.shouldHideBottomNavBar,
            i = n === void 0 ? !1 : n,
            l = a === void 0 ? !1 : a,
            u = r("usePolarisAnalyticsContext")(),
            c = r("usePolarisPageID")(),
            p = r("usePolarisFingerprintingDisclosureSeen")(),
            g = p[0],
            y = p[1],
            C;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (C = o("PolarisConsentQEHelpers").shouldShowIPFingerPrintingDisclosure(), t[0] = C) : C = t[0];
        var b = C,
            v = o("PolarisReactRedux.react").useSelector(h),
            S = m(!1),
            R = S[0],
            L = S[1],
            E = o("PolarisReactRedux.react").useDispatch(),
            k = r("usePolarisIsSmallScreen")(),
            I;
        t[1] !== E || t[2] !== y ? (I = function() {
            L(!0), y(), E({
                type: "IP_FINGERPRINTING_DISMISSED"
            })
        }, t[1] = E, t[2] = y, t[3] = I) : I = t[3];
        var T = I,
            D = b && !g && !v,
            x, $;
        if (t[4] !== T || t[5] !== c || t[6] !== D ? (x = function() {
                if (D) {
                    o("PolarisLoggedOutCtaImpressionLogger").logLoggedOutCtaImpressionEvent(f, c);
                    var e = window.setTimeout(function() {
                        T()
                    }, 15e3);
                    return (function() {
                        return window.clearTimeout(e)
                    })
                }
            }, $ = [T, c, D], t[4] = T, t[5] = c, t[6] = D, t[7] = x, t[8] = $) : (x = t[7], $ = t[8]), d(x, $), !D) return null;
        var P;
        t[9] !== u ? (P = u === "reelsTab" && !o("PolarisUA").isDesktop(), t[9] = u, t[10] = P) : P = t[10];
        var N = P,
            M;
        t[11] !== N || t[12] !== i || t[13] !== l ? (M = function() {
            return i ? [_.topLabel, o("PolarisUA").isDesktop() ? _.topLabelDesktop : _.topLabelMobile] : N ? [_.bottomLabel, _.bottomLabelReels] : [_.bottomLabel, !o("PolarisUA").isDesktop() && _.bottomLabelMobile, l && _.hideBottomNavBar]
        }, t[11] = N, t[12] = i, t[13] = l, t[14] = M) : M = t[14];
        var w = M,
            A = !N && _.overlay,
            F = R && _.dismiss,
            O;
        t[15] !== F || t[16] !== A ? (O = [A, F], t[15] = F, t[16] = A, t[17] = O) : O = t[17];
        var B;
        t[18] !== w ? (B = w(), t[18] = w, t[19] = B) : B = t[19];
        var W = k ? _.iconMobile : _.icon,
            q;
        t[20] === Symbol.for("react.memo_cache_sentinel") ? (q = s.jsx(r("IGDSXPanoFilledIcon.react"), {
            alt: o("PolarisGenericStrings").CLOSE_TEXT,
            color: "ig-primary-icon",
            size: 12
        }), t[20] = q) : q = t[20];
        var U;
        t[21] !== T ? (U = s.jsx(r("IGDSIconButton.react"), {
            onClick: T,
            padding: 8,
            children: q
        }), t[21] = T, t[22] = U) : U = t[22];
        var V;
        t[23] !== W || t[24] !== U ? (V = s.jsx(r("IGDSBox.react"), {
            xstyle: W,
            children: U
        }), t[23] = W, t[24] = U, t[25] = V) : V = t[25];
        var H = k ? 300 : "100%",
            G = k ? 300 : "100%",
            z = k ? 6 : 0,
            j = k ? 3 : 4,
            K = k ? 300 : "70%",
            Q;
        t[26] === Symbol.for("react.memo_cache_sentinel") ? (Q = s.jsx(r("IGDSText.react"), {
            color: "primaryText",
            size: "footnote",
            textAlign: "start",
            children: o("PolarisConsentStrings.react").INSTAGRAM_TERMS_OF_USE_AND_PRIVACY_POLICY_TEXT
        }), t[26] = Q) : Q = t[26];
        var X;
        t[27] !== H || t[28] !== G || t[29] !== z || t[30] !== j || t[31] !== K ? (X = s.jsx(r("IGDSBox.react"), {
            maxWidth: H,
            minWidth: G,
            paddingX: z,
            paddingY: j,
            width: K,
            children: Q
        }), t[27] = H, t[28] = G, t[29] = z, t[30] = j, t[31] = K, t[32] = X) : X = t[32];
        var Y;
        t[33] !== B || t[34] !== V || t[35] !== X ? (Y = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            color: "alwaysWhite",
            direction: "row",
            display: "flex",
            justifyContent: "between",
            xstyle: B,
            children: [V, X]
        }), t[33] = B, t[34] = V, t[35] = X, t[36] = Y) : Y = t[36];
        var J;
        return t[37] !== O || t[38] !== Y ? (J = s.jsx(r("IGDSBox.react"), {
            xstyle: O,
            children: Y
        }), t[37] = O, t[38] = Y, t[39] = J) : J = t[39], J
    }

    function h(e) {
        return e.consent.ipFingerprintingDismissed
    }
    l.default = g
}), 98)
__d("IGDSPrivateToast.react", ["BaseTheme.react", "IGDSBox.react", "IGDSTextVariants.react", "IGDSThemeConfig", "react", "react-compiler-runtime", "useCurrentDisplayMode", "useFadeEffect"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = "x1di15od-B",
        c = "x1xuf6tn-B",
        d = {
            messageBox: {
                flexBasis: "x1t1x2f9",
                flexGrow: "x1iyjqo2",
                flexShrink: "xs83m0k",
                height: "x5yr21d",
                overflowX: "xw2csxc",
                overflowY: "x1odjw0f",
                $$css: !0
            },
            rootBox: {
                flexBasis: "x1t1x2f9",
                flexGrow: "x1iyjqo2",
                flexShrink: "xs83m0k",
                $$css: !0
            }
        };

    function m(e) {
        var t = o("react-compiler-runtime").c(32),
            n = e.ref,
            a = e.actionComponent,
            i = e["data-testid"],
            l = e.icon,
            u = e.isVisible,
            m = e.message,
            p = e.messageSecondary,
            _ = e.onClose,
            f = e.target,
            g = f === void 0 ? "center" : f,
            h = r("useFadeEffect")(u),
            y = h[1],
            C = h[2],
            b = r("useCurrentDisplayMode")(),
            v = b === "dark" ? "light" : "dark",
            S;
        t[0] !== a || t[1] !== u || t[2] !== y || t[3] !== g ? (S = {
            0: {
                className: "x6s0dn4 x1jx94hy x1obq294 x5a5i1n xde0f50 x15x8krk xdy0x9s x78zum5 x2lah0s x1qughib xg01cxk xyamay9 x1xnnf8n x1l90r2v x106a9eq x2b8uid xeroabh"
            },
            4: {
                className: "x6s0dn4 x1jx94hy x1obq294 x5a5i1n xde0f50 x15x8krk xdy0x9s x78zum5 x2lah0s x1qughib xg01cxk xyamay9 x1xnnf8n x1l90r2v x106a9eq x2b8uid"
            },
            2: {
                className: "x6s0dn4 x1jx94hy x1obq294 x5a5i1n xde0f50 x15x8krk xdy0x9s x78zum5 x2lah0s x1qughib xyamay9 x1xnnf8n x1l90r2v x106a9eq x2b8uid xeroabh xs4xyr0 x1wpepyw x4hg4is x1iy03kw"
            },
            6: {
                className: "x6s0dn4 x1jx94hy x1obq294 x5a5i1n xde0f50 x15x8krk xdy0x9s x78zum5 x2lah0s x1qughib xyamay9 x1xnnf8n x1l90r2v x106a9eq x2b8uid xs4xyr0 x1wpepyw x4hg4is x1iy03kw"
            },
            1: {
                className: "x6s0dn4 x1jx94hy x1obq294 x5a5i1n xde0f50 x15x8krk xdy0x9s x78zum5 x2lah0s x1qughib xyamay9 x1xnnf8n x1l90r2v x106a9eq x2b8uid xeroabh xs4xyr0 xqf3suz x4hg4is xg01cxk"
            },
            5: {
                className: "x6s0dn4 x1jx94hy x1obq294 x5a5i1n xde0f50 x15x8krk xdy0x9s x78zum5 x2lah0s x1qughib xyamay9 x1xnnf8n x1l90r2v x106a9eq x2b8uid xs4xyr0 xqf3suz x4hg4is xg01cxk"
            },
            3: {
                className: "x6s0dn4 x1jx94hy x1obq294 x5a5i1n xde0f50 x15x8krk xdy0x9s x78zum5 x2lah0s x1qughib xyamay9 x1xnnf8n x1l90r2v x106a9eq x2b8uid xeroabh xs4xyr0 xqf3suz x4hg4is xg01cxk"
            },
            7: {
                className: "x6s0dn4 x1jx94hy x1obq294 x5a5i1n xde0f50 x15x8krk xdy0x9s x78zum5 x2lah0s x1qughib xyamay9 x1xnnf8n x1l90r2v x106a9eq x2b8uid xs4xyr0 xqf3suz x4hg4is xg01cxk"
            }
        } [(g === "center" && a == null) << 2 | !!y << 1 | !u << 0], t[0] = a, t[1] = u, t[2] = y, t[3] = g, t[4] = S) : S = t[4];
        var R;
        t[5] !== _ ? (R = function(t) {
            t.animationName === c && _ != null && _()
        }, t[5] = _, t[6] = R) : R = t[6];
        var L;
        t[7] !== l ? (L = l != null && s.jsx(r("IGDSBox.react"), {
            marginEnd: 3,
            children: l
        }), t[7] = l, t[8] = L) : L = t[8];
        var E;
        t[9] !== m ? (E = s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            maxLines: 3,
            textAlign: "start",
            zeroMargin: !0,
            children: m
        }), t[9] = m, t[10] = E) : E = t[10];
        var k;
        t[11] !== p ? (k = p != null && s.jsx(r("IGDSBox.react"), {
            marginTop: 1,
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                maxLines: 1,
                textAlign: "start",
                zeroMargin: !0,
                children: p
            })
        }), t[11] = p, t[12] = k) : k = t[12];
        var I;
        t[13] !== E || t[14] !== k ? (I = s.jsxs(r("IGDSBox.react"), {
            direction: "column",
            justifyContent: "center",
            wrap: !0,
            xstyle: d.messageBox,
            children: [E, k]
        }), t[13] = E, t[14] = k, t[15] = I) : I = t[15];
        var T;
        t[16] !== n || t[17] !== L || t[18] !== I ? (T = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            containerRef: n,
            direction: "row",
            overflow: "hidden",
            xstyle: d.rootBox,
            children: [L, I]
        }), t[16] = n, t[17] = L, t[18] = I, t[19] = T) : T = t[19];
        var D;
        t[20] !== a ? (D = a != null && s.jsx("div", {
            className: "x1c4vz4f x2lah0s",
            children: a
        }), t[20] = a, t[21] = D) : D = t[21];
        var x;
        t[22] !== S || t[23] !== R || t[24] !== T || t[25] !== D ? (x = s.jsxs("div", babelHelpers.extends({}, S, {
            onAnimationEnd: R,
            children: [T, D]
        })), t[22] = S, t[23] = R, t[24] = T, t[25] = D, t[26] = x) : x = t[26];
        var $;
        return t[27] !== C || t[28] !== i || t[29] !== v || t[30] !== x ? ($ = s.jsx(r("BaseTheme.react"), {
            "aria-atomic": !0,
            config: r("IGDSThemeConfig"),
            displayMode: v,
            ref: C,
            role: "alert",
            testid: void 0,
            children: x
        }), t[27] = C, t[28] = i, t[29] = v, t[30] = x, t[31] = $) : $ = t[31], $
    }
    l.default = m
}), 98)
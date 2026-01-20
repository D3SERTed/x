__d("IGDSDialogLegacy.react", ["fbt", "BaseDialog.react", "IGDSChevronLeftFilledIcon.react", "IGDSIconButton.react", "IGDSXFilledIcon.react", "PolarisUA", "react", "react-compiler-runtime", "shouldUseIGDSPrismDialog", "stylex"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = s._( /*BTDS*/ "Back"),
        m = s._( /*BTDS*/ "Close"),
        p = "x1saec3i-B",
        _ = {
            bottomSheet: {
                borderStartEndRadius: "x18nydb4",
                borderStartStartRadius: "x1bphaa0",
                bottom: "x1ey2m1c",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                position: "xixxii4",
                $$css: !0
            },
            defaultWidth: {
                maxWidth: "x1j9u4d2",
                minWidth: "x1klvvdw",
                width: "x1wqampe",
                $$css: !0
            },
            extraLargeWidth: {
                maxWidth: "xnfiwf0",
                width: "xh8yej3",
                $$css: !0
            },
            fixedHeight: {
                height: "xo1d8dh",
                $$css: !0
            },
            fixedHeightMobileFullScreen: {
                "@media (max-width: 736px)_height": "x1h2u847",
                $$css: !0
            },
            fullscreenResponsiveWidth: {
                marginTop: "xdj266r",
                marginInlineEnd: "x14z9mp",
                marginBottom: "xat24cr",
                marginInlineStart: "x1lziwak",
                width: "xh8yej3",
                $$css: !0
            },
            innerContent: {
                backgroundColor: "x7r02ix",
                borderStartStartRadius: "x1bphaa0",
                borderStartEndRadius: "x18nydb4",
                borderEndEndRadius: "xcm95gh",
                borderEndStartRadius: "x1vsb9q8",
                maxHeight: "xb88tzc",
                overflowX: "xw2csxc",
                overflowY: "x1odjw0f",
                "@media (max-width: 736px)_maxHeight": "x5fp0pe",
                $$css: !0
            },
            innerContentFixedHeight: {
                height: "x5yr21d",
                $$css: !0
            },
            innerContentFullscreenFixed: {
                borderStartStartRadius: "x15mokao",
                borderStartEndRadius: "x1ga7v0g",
                borderEndEndRadius: "x16uus16",
                borderEndStartRadius: "xbiv7yw",
                bottom: "x1ey2m1c",
                height: "x5yr21d",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                position: "xixxii4",
                top: "x13vifvy",
                $$css: !0
            },
            innerContentFullscreenResponsive: {
                alignItems: "x1qjc9v5",
                backgroundColor: "xjbqb8w",
                borderStartStartRadius: "xjwep3j",
                borderStartEndRadius: "x1t39747",
                borderEndEndRadius: "x1wcsgtt",
                borderEndStartRadius: "x1pczhz8",
                marginTop: "xr1yuqi",
                marginInlineEnd: "x11t971q",
                marginBottom: "x4ii5y1",
                marginInlineStart: "xvc5jky",
                maxWidth: "x15h9jz8",
                pointerEvents: "x47corl",
                width: "xh8yej3",
                "@media (max-width: 736px)_display": "xir0mxb",
                "@media (max-width: 736px)_justifyContent": "x1juhsu6",
                $$css: !0
            },
            innerContentLargeWidth: {
                "@media (max-width: 736px)_borderStartStartRadius": "xvrrbal",
                "@media (max-width: 736px)_borderStartEndRadius": "x11ajlmh",
                "@media (max-width: 736px)_borderEndEndRadius": "x11y6td3",
                "@media (max-width: 736px)_borderEndStartRadius": "xggnzti",
                "@media (max-width: 736px)_flexGrow": "xyk3r29",
                $$css: !0
            },
            innerContentLargeWidthNotFullScreen: {
                "@media (max-width: 736px)_height": "x19onx9a",
                $$css: !0
            },
            innerContentPrism: {
                backgroundColor: "x7r02ix",
                borderStartStartRadius: "x15fl9t6",
                borderStartEndRadius: "x1yw9sn2",
                borderEndEndRadius: "x1evh3fb",
                borderEndStartRadius: "x4giqqa",
                maxHeight: "xb88tzc",
                overflowX: "xw2csxc",
                overflowY: "x1odjw0f",
                "@media (max-width: 736px)_maxHeight": "x5fp0pe",
                $$css: !0
            },
            largeWidth: {
                width: "x1m7g9aj",
                "@media (max-width: 736px)_alignSelf": "x1xvjs7e",
                "@media (max-width: 736px)_flexGrow": "xyk3r29",
                "@media (max-width: 736px)_marginTop": "xnfgh3p",
                "@media (max-width: 736px)_marginInlineEnd": "x1eafqnf",
                "@media (max-width: 736px)_marginBottom": "x1u827li",
                "@media (max-width: 736px)_marginInlineStart": "x5h7zaz",
                "@media (max-width: 736px)_maxHeight": "x10plwgw",
                "@media (max-width: 736px)_overflowX": "x94yzjh",
                "@media (max-width: 736px)_overflowY": "x1q2yyqt",
                "@media (max-width: 736px)_width": "x1kuriv8",
                $$css: !0
            },
            largeWidthNotFullScreen: {
                width: "x1m7g9aj",
                "@media (max-width: 736px)_alignItems": "xy2hj3m",
                "@media (max-width: 736px)_display": "xir0mxb",
                "@media (max-width: 736px)_height": "x19osjzx",
                "@media (max-width: 736px)_justifyContent": "x1juhsu6",
                "@media (max-width: 736px)_marginTop": "xnfgh3p",
                "@media (max-width: 736px)_marginInlineEnd": "x1eafqnf",
                "@media (max-width: 736px)_marginBottom": "x1u827li",
                "@media (max-width: 736px)_marginInlineStart": "x5h7zaz",
                "@media (max-width: 736px)_paddingTop": "x1u6teax",
                "@media (max-width: 736px)_paddingInlineEnd": "xtddwlf",
                "@media (max-width: 736px)_paddingBottom": "x1crxz2b",
                "@media (max-width: 736px)_paddingInlineStart": "xxm42tg",
                "@media (max-width: 736px)_width": "xr2spqc",
                $$css: !0
            },
            popInAnimation: {
                animationDuration: "xw8ag78",
                animationIterationCount: "x1v7wizp",
                animationName: "xc7qz2s",
                animationTimingFunction: "xa3vuyk",
                $$css: !0
            },
            prismDefault: {
                maxHeight: "xqui1pq",
                minHeight: "x5mc7k8",
                width: "xewp6mh x19lxi20",
                $$css: !0
            },
            root: {
                flexShrink: "xs83m0k",
                marginTop: "x1sy10c2",
                marginInlineEnd: "x3aesyq",
                marginBottom: "xieb3on",
                marginInlineStart: "xqsn43r",
                maxHeight: "x1iy3rx",
                position: "x1n2onr6",
                $$css: !0
            },
            small: {
                maxWidth: "x1j9u4d2",
                minWidth: "x1klvvdw",
                width: "x1wqampe",
                $$css: !0
            },
            transparentBackground: {
                backgroundColor: "xjbqb8w",
                $$css: !0
            }
        },
        f = {
            content: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                justifyContent: "xl56j7k",
                position: "x1n2onr6",
                $$css: !0
            },
            defaultWidthMobile: {
                width: "xh8yej3",
                $$css: !0
            },
            fullscreenResponsiveWidthContent: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                height: "x5yr21d",
                marginTop: "xdj266r",
                marginInlineEnd: "x14z9mp",
                marginBottom: "xat24cr",
                marginInlineStart: "x1lziwak",
                pointerEvents: "x47corl",
                width: "xh8yej3",
                $$css: !0
            }
        };

    function g(t) {
        var n = o("react-compiler-runtime").c(56),
            a = t.aboveContent,
            i = t.anchorXStyle,
            l = t.backButtonPosition,
            s = t.backgroundColor,
            u = t.children,
            p = t.closeButtonPosition,
            g = t.disableClosingWithEscape,
            y = t.disableClosingWithMask,
            C = t.enablePopInAnimation,
            b = t.fixedHeight,
            v = t.fixedWidth,
            S = t.forceTop,
            R = t.innerContentXStyle,
            L = t.isBottomSheet,
            E = t.isMobileFullScreen,
            k = t.isVisible,
            I = t.label,
            T = t.onBack,
            D = t.onClose,
            x = t.ref,
            $ = t.size,
            P = t.testid,
            N = t.xStyle,
            M = l === void 0 ? "hidden" : l,
            w = s === void 0 ? "DEPRECATED_white" : s,
            A = p === void 0 ? "hidden" : p,
            F = C === void 0 ? !1 : C,
            O = v === void 0 ? !0 : v,
            B = L === void 0 ? !1 : L,
            W = E === void 0 ? !0 : E,
            q = $ === void 0 ? "default" : $,
            U;
        n[0] === Symbol.for("react.memo_cache_sentinel") ? (U = r("shouldUseIGDSPrismDialog")(), n[0] = U) : U = n[0];
        var V = U,
            H;
        n[1] !== M || n[2] !== T ? (H = M === "background" && T && c.jsx("div", {
            className: "xjwk6fx x10l6tqk xs7f9wi x1vjfegm",
            children: c.jsx(r("IGDSIconButton.react"), {
                onClick: T,
                children: c.jsx(r("IGDSChevronLeftFilledIcon.react"), {
                    alt: d,
                    color: "web-always-white",
                    size: 18
                })
            })
        }), n[1] = M, n[2] = T, n[3] = H) : H = n[3];
        var G;
        n[4] !== A || n[5] !== D ? (G = A === "background" && D && c.jsx("div", {
            className: "xo2ifbc x10l6tqk x1eu8d0j x1vjfegm",
            children: c.jsx(r("IGDSIconButton.react"), {
                onClick: D,
                children: c.jsx(r("IGDSXFilledIcon.react"), {
                    alt: m,
                    color: "web-always-white",
                    size: 18
                })
            })
        }), n[4] = A, n[5] = D, n[6] = G) : G = n[6];
        var z = D != null ? D : h,
            j;
        n[7] !== O || n[8] !== q ? (j = O === !0 && q === "default" && o("PolarisUA").isMobile() && f.defaultWidthMobile, n[7] = O, n[8] = q, n[9] = j) : j = n[9];
        var K = q === "fullscreenResponsive" && f.fullscreenResponsiveWidthContent,
            Q;
        n[10] !== j || n[11] !== K ? (Q = [f.content, j, K], n[10] = j, n[11] = K, n[12] = Q) : Q = n[12];
        var X;
        n[13] !== w || n[14] !== F || n[15] !== b || n[16] !== O || n[17] !== B || n[18] !== W || n[19] !== q ? (X = (e || (e = r("stylex"))).props(_.root, w === "DEPRECATED_transparent" && _.transparentBackground, O === !0 && q === "default" && (V ? _.prismDefault : _.defaultWidth), W === !0 && O === !0 && q === "large" && _.largeWidth, O === !0 && q === "extraLarge" && _.extraLargeWidth, q === "fullscreenResponsive" && _.fullscreenResponsiveWidth, b === !0 && _.fixedHeight, b === !0 && W === !0 && q === "large" && _.fixedHeightMobileFullScreen, F === !0 && _.popInAnimation, W === !1 && O === !0 && q === "large" && _.largeWidthNotFullScreen, O === !0 && q === "small" && _.small, B === !0 && _.bottomSheet), n[13] = w, n[14] = F, n[15] = b, n[16] = O, n[17] = B, n[18] = W, n[19] = q, n[20] = X) : X = n[20];
        var Y;
        n[21] !== M || n[22] !== T ? (Y = M === "body" && T && c.jsx("div", {
            className: "xzwoauc x10l6tqk x1tk7jg1 x1vjfegm",
            children: c.jsx(r("IGDSIconButton.react"), {
                onClick: T,
                children: c.jsx(r("IGDSChevronLeftFilledIcon.react"), {
                    alt: d,
                    size: 18
                })
            })
        }), n[21] = M, n[22] = T, n[23] = Y) : Y = n[23];
        var J;
        n[24] !== A || n[25] !== D ? (J = A === "body" && D && c.jsx("div", {
            className: "xdg88n9 x10l6tqk x1tk7jg1 x1vjfegm",
            children: c.jsx(r("IGDSIconButton.react"), {
                onClick: D,
                children: c.jsx(r("IGDSXFilledIcon.react"), {
                    alt: m,
                    size: 18
                })
            })
        }), n[24] = A, n[25] = D, n[26] = J) : J = n[26];
        var Z;
        n[27] !== b || n[28] !== R || n[29] !== W || n[30] !== q || n[31] !== N ? (Z = (e || (e = r("stylex"))).props(V ? _.innerContentPrism : _.innerContent, b === !0 && _.innerContentFixedHeight, q === "fullscreenResponsive" && _.innerContentFullscreenResponsive, W === !0 && q === "large" && _.innerContentLargeWidth, W === !1 && q === "large" && _.innerContentLargeWidthNotFullScreen, q === "fullscreen" && _.innerContentFullscreenFixed, R, N), n[27] = b, n[28] = R, n[29] = W, n[30] = q, n[31] = N, n[32] = Z) : Z = n[32];
        var ee;
        n[33] !== u || n[34] !== Z ? (ee = c.jsx("div", babelHelpers.extends({}, Z, {
            children: u
        })), n[33] = u, n[34] = Z, n[35] = ee) : ee = n[35];
        var te;
        n[36] !== a || n[37] !== X || n[38] !== Y || n[39] !== J || n[40] !== ee ? (te = c.jsxs("div", babelHelpers.extends({}, X, {
            children: [Y, J, a, ee]
        })), n[36] = a, n[37] = X, n[38] = Y, n[39] = J, n[40] = ee, n[41] = te) : te = n[41];
        var ne;
        n[42] !== i || n[43] !== g || n[44] !== y || n[45] !== I || n[46] !== x || n[47] !== z || n[48] !== Q || n[49] !== te || n[50] !== P ? (ne = c.jsx(r("BaseDialog.react"), {
            anchorXStyle: i,
            "aria-label": I,
            disableClosingWithEscape: g,
            disableClosingWithMask: y,
            onClose: z,
            ref: x,
            testid: void 0,
            xstyle: Q,
            children: te
        }), n[42] = i, n[43] = g, n[44] = y, n[45] = I, n[46] = x, n[47] = z, n[48] = Q, n[49] = te, n[50] = P, n[51] = ne) : ne = n[51];
        var re;
        return n[52] !== H || n[53] !== G || n[54] !== ne ? (re = c.jsxs(c.Fragment, {
            children: [H, G, ne]
        }), n[52] = H, n[53] = G, n[54] = ne, n[55] = re) : re = n[55], re
    }

    function h() {}
    l.default = g
}), 226)
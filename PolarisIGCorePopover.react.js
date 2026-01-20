__d("PolarisIGCorePopover.react", ["CometOnOutsideClick.react", "Locale", "PolarisTransition.react", "emptyFunction", "justknobx", "react", "react-compiler-runtime", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            animationClosed: {
                opacity: "xg01cxk",
                transform: "xanp114",
                transition: "x1rhc7b1",
                $$css: !0
            },
            animationOpen: {
                opacity: "x1hc1fzr",
                transform: "xnn1q72",
                transition: "x1ra8jc1",
                $$css: !0
            },
            animationUp: {
                transform: "x1v49fql",
                $$css: !0
            },
            boldShadow: {
                boxShadow: "x1rj4ezl",
                $$css: !0
            },
            curvedArrow: {
                backgroundColor: "xgf5ljw",
                borderTopColor: "x1liayuz",
                borderInlineEndColor: "xhpmhs8",
                borderBottomColor: "x1w0125n",
                borderInlineStartColor: "x1u4yfpi",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                bottom: "xqd3l62",
                clipPath: "xfp8t6d",
                height: "x1qx5ct2",
                position: "x10l6tqk",
                transform: "x1rbgqaq",
                width: "x1a00udw",
                $$css: !0
            },
            curvedArrowLeft: {
                left: "xcf9131",
                top: "x1dfx0jo",
                transform: "x7p49u4",
                $$css: !0
            },
            curvedArrowTop: {
                top: "x1fur4o1",
                transform: "x1iffjtl",
                $$css: !0
            },
            fullWidth: {
                width: "xh8yej3",
                $$css: !0
            },
            root: {
                backgroundColor: "xgf5ljw",
                borderStartStartRadius: "x1i5p2am",
                borderStartEndRadius: "x1whfx0g",
                borderEndEndRadius: "xr2y4jy",
                borderEndStartRadius: "x1ihp6rs",
                boxShadow: "xyu97ju",
                position: "x10l6tqk",
                zIndex: "xzkaem6",
                $$css: !0
            },
            rootCurvedArrow: {
                backgroundColor: "xgf5ljw",
                borderStartStartRadius: "x1i5p2am",
                borderStartEndRadius: "x1whfx0g",
                borderEndEndRadius: "xr2y4jy",
                borderEndStartRadius: "x1ihp6rs",
                filter: "x1k5kh5c",
                position: "x10l6tqk",
                zIndex: "xzkaem6",
                $$css: !0
            },
            rootFillContainer: {
                height: "x5yr21d",
                width: "xh8yej3",
                $$css: !0
            },
            transformBottom: {
                transformOrigin: "x18ouj0k",
                $$css: !0
            },
            transformTop: {
                transformOrigin: "x1dp6rp6",
                $$css: !0
            },
            triangle: {
                backgroundColor: "xgf5ljw",
                borderTopColor: "x1liayuz",
                borderInlineEndColor: "xhpmhs8",
                borderBottomColor: "x1w0125n",
                borderInlineStartColor: "x1u4yfpi",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                bottom: "xsugpx9",
                boxShadow: "xyu97ju",
                height: "x1v9usgg",
                position: "x10l6tqk",
                transform: "x1158fpu",
                width: "x6jxa94",
                $$css: !0
            },
            triangleTop: {
                bottom: "x1ey2m1c",
                top: "xtu2xtp",
                $$css: !0
            }
        };

    function d(t) {
        var n = o("react-compiler-runtime").c(20),
            a = t.arrowEndOffset,
            i = t.arrowPosition,
            l = t.arrowStartOffset,
            s = t.arrowVerticalOffset,
            d = t.arrowVerticalPosition,
            m = t.boldBoxShadow,
            p = t.children,
            _ = t.fillContainer,
            f = t.fullWidth,
            g = t.hideArrow,
            h = t.isVisible,
            y = t.onClose,
            C = t.style,
            b = i === void 0 ? "bottom" : i,
            v = d === void 0 ? "center" : d,
            S = m === void 0 ? !1 : m,
            R = _ === void 0 ? !1 : _,
            L = f === void 0 ? !1 : f,
            E = g === void 0 ? !1 : g,
            k = y === void 0 ? r("emptyFunction") : y,
            I;
        n[0] === Symbol.for("react.memo_cache_sentinel") ? (I = r("justknobx")._("589"), n[0] = I) : I = n[0];
        var T = I,
            D;
        if (n[1] !== a || n[2] !== l || n[3] !== s || n[4] !== v) {
            D = {}, s != null && (v === "top" ? D.top = "calc(" + s + " - 8px)" : v === "bottom" ? (D.bottom = "calc(" + s + " - 8px)", D.top = "unset") : D.top = "calc(50% - 8px)");
            var x = o("Locale").isRTL();
            if (l != null) {
                var $ = l + "px";
                x ? D.right = $ : D.left = $
            }
            if (a != null) {
                var P = a + "px";
                x ? D.left = P : D.right = P
            }
            n[1] = a, n[2] = l, n[3] = s, n[4] = v, n[5] = D
        } else D = n[5];
        var N;
        n[6] !== b || n[7] !== D || n[8] !== S || n[9] !== p || n[10] !== R || n[11] !== L || n[12] !== E || n[13] !== h || n[14] !== k || n[15] !== C ? (N = function(n) {
            return (h || n !== o("PolarisTransition.react").TRANSITION_STATUS.EXITED) && u.jsx(r("CometOnOutsideClick.react"), {
                onOutsideClick: k,
                children: function(a) {
                    return u.jsxs("div", {
                        "aria-hidden": !h,
                        className: (e || (e = r("stylex")))(T === !0 && c.rootCurvedArrow, T !== !0 && c.root, L && c.fullWidth, R && c.rootFillContainer, b === "top" && c.animationUp, (n === o("PolarisTransition.react").TRANSITION_STATUS.EXITING || n === o("PolarisTransition.react").TRANSITION_STATUS.EXITED) && c.animationClosed, (n === o("PolarisTransition.react").TRANSITION_STATUS.ENTERING || n === o("PolarisTransition.react").TRANSITION_STATUS.ENTERED) && c.animationOpen, b === "top" && c.transformTop, b === "bottom" && c.transformBottom, S === !0 && c.boldShadow),
                        ref: a,
                        style: C,
                        children: [!E && u.jsx("div", {
                            className: (e || (e = r("stylex")))(T === !0 && c.curvedArrow, T !== !0 && c.triangle, b === "top" && T === !0 && c.curvedArrowTop, b === "top" && T !== !0 && c.triangleTop, b === "start" && T === !0 && c.curvedArrowLeft),
                            style: D
                        }), u.jsx("div", {
                            className: "x1qjc9v5 xgf5ljw x1i5p2am x1whfx0g xr2y4jy x1ihp6rs x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xk390pu x5yr21d xdj266r x14z9mp xat24cr x1lziwak x6ikm8r x1odjw0f xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf xh8yej3",
                            children: p
                        }), u.jsx("div", {
                            className: "x1qjc9v5 xl88l13 x12ol6y4 x180vkcf x1khw62d x709u02 x972fbf x10w94by x1qhh985 x14e42zd x1ey2m1c x9f619 x78zum5 xdt5ytf x2lah0s xk390pu xdk7pt x1o0tod xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x10l6tqk x11njtxf xh8yej3"
                        })]
                    })
                }
            })
        }, n[6] = b, n[7] = D, n[8] = S, n[9] = p, n[10] = R, n[11] = L, n[12] = E, n[13] = h, n[14] = k, n[15] = C, n[16] = N) : N = n[16];
        var M;
        return n[17] !== h || n[18] !== N ? (M = u.jsx(o("PolarisTransition.react").Transition, {
            in: h,
            timeout: 75,
            children: N
        }), n[17] = h, n[18] = N, n[19] = M) : M = n[19], M
    }
    l.default = d
}), 98)
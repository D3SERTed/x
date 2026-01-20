__d("IGDSPrivateToaster.react", ["BaseContextualLayer.react", "DateConsts", "IGDSPrivateToast.react", "IGDSPrivateToastContext", "PolarisUA", "clearTimeout", "react", "react-compiler-runtime", "setTimeout", "stylex", "useSinglePartialViewImpression"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useEffect,
        p = c.useLayoutEffect,
        _ = c.useMemo,
        f = c.useRef,
        g = c.useState,
        h = 3,
        y = {
            bottomContainer: {
                alignItems: "x6s0dn4",
                bottom: "x3h4tne",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                left: "x1nrll8i",
                insetInlineStart: null,
                insetInlineEnd: null,
                position: "xixxii4",
                transform: "xjebx4m",
                zIndex: "xzkaem6",
                $$css: !0
            },
            bottomLeftContainer: {
                alignItems: "x6s0dn4",
                bottom: "x3h4tne",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                insetInlineStart: "xr2ch4k",
                left: null,
                right: null,
                position: "xixxii4",
                zIndex: "xzkaem6",
                $$css: !0
            },
            bottomRightContainer: {
                alignItems: "x6s0dn4",
                bottom: "x3h4tne",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                insetInlineEnd: "x145d82y",
                left: null,
                right: null,
                position: "xixxii4",
                zIndex: "xzkaem6",
                $$css: !0
            },
            centerContainer: {
                left: "x1nrll8i",
                insetInlineStart: null,
                insetInlineEnd: null,
                position: "xixxii4",
                top: "xwa60dl",
                transform: "x11lhmoz",
                zIndex: "xzkaem6",
                $$css: !0
            }
        },
        C = 3 * o("DateConsts").MS_PER_SEC;

    function b(e) {
        var t = o("react-compiler-runtime").c(29),
            n = e.config,
            a = e.toast,
            i = g("transition"),
            l = i[0],
            s = i[1],
            c = g(null),
            d = c[0],
            _ = c[1],
            h = n.isVisible === !1,
            y = g(h),
            b = y[0],
            v = y[1],
            S = f(null),
            R = n.isSticky != null && n.isSticky,
            L = n.duration != null ? n.duration : C,
            k, I;
        t[0] !== h ? (k = function() {
            return v(!h)
        }, I = [h], t[0] = h, t[1] = k, t[2] = I) : (k = t[1], I = t[2]), p(k, I);
        var T;
        t[3] !== L || t[4] !== R || t[5] !== b ? (T = function() {
            return b && !R ? S.current = r("setTimeout")(function() {
                v(!1)
            }, L) : r("clearTimeout")(S.current), (function() {
                return r("clearTimeout")(S.current)
            })
        }, t[3] = L, t[4] = R, t[5] = b, t[6] = T) : T = t[6];
        var D;
        t[7] !== n || t[8] !== L || t[9] !== R || t[10] !== b ? (D = [b, n, L, R], t[7] = n, t[8] = L, t[9] = R, t[10] = b, t[11] = D) : D = t[11], m(T, D);
        var x;
        t[12] !== n || t[13] !== l || t[14] !== d ? (x = function() {
            d == null || d(l), n.onAfterHide == null || n.onAfterHide()
        }, t[12] = n, t[13] = l, t[14] = d, t[15] = x) : x = t[15];
        var $ = x,
            P;
        t[16] === Symbol.for("react.memo_cache_sentinel") ? (P = function(t) {
            return _(function(e) {
                return t
            }), (function(e) {
                v(!1), s(e)
            })
        }, t[16] = P) : P = t[16];
        var N = P,
            M;
        t[17] === Symbol.for("react.memo_cache_sentinel") ? (M = {
            onHideFactory: N
        }, t[17] = M) : M = t[17];
        var w = M,
            A;
        t[18] === Symbol.for("react.memo_cache_sentinel") ? (A = {
            className: "xjkvuk6"
        }, t[18] = A) : A = t[18];
        var F;
        t[19] !== b || t[20] !== $ ? (F = function() {
            !b && $()
        }, t[19] = b, t[20] = $, t[21] = F) : F = t[21];
        var O;
        t[22] !== n || t[23] !== b || t[24] !== a ? (O = u.jsx(r("IGDSPrivateToastContext").Provider, {
            value: w,
            children: u.jsx(E, {
                config: n,
                isVisible: b,
                toast: a
            })
        }), t[22] = n, t[23] = b, t[24] = a, t[25] = O) : O = t[25];
        var B;
        return t[26] !== O || t[27] !== F ? (B = u.jsx("div", babelHelpers.extends({}, A, {
            onAnimationEnd: F,
            children: O
        })), t[26] = O, t[27] = F, t[28] = B) : B = t[28], B
    }

    function v(e) {
        var t = o("react-compiler-runtime").c(23),
            n = e["data-testid"],
            a = e.items,
            i;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = o("PolarisUA").isMobile(), t[0] = i) : i = t[0];
        var l = i,
            s = f(null);
        if (a.length === 0) return null;
        var c, d, m, p;
        t[1] !== a ? (p = [], m = [], c = [], d = [], a.map(function(e) {
            e: switch (e.toast.target) {
                case "center": {
                    p.push(e);
                    break e
                }
                case "bottom": {
                    m.push(e);
                    break e
                }
                case "bottom-left": {
                    l ? m.push(e) : c.push(e);
                    break e
                }
                case "bottom-right": {
                    l ? m.push(e) : d.push(e);
                    break e
                }
                default:
                    k(e.toast) ? m.push(e) : p.push(e)
            }
        }), t[1] = a, t[2] = c, t[3] = d, t[4] = m, t[5] = p) : (c = t[2], d = t[3], m = t[4], p = t[5]);
        var _;
        t[6] !== p || t[7] !== n ? (_ = u.jsx(R, {
            "data-testid": void 0,
            items: p,
            target: "center"
        }), t[6] = p, t[7] = n, t[8] = _) : _ = t[8];
        var g;
        t[9] !== m || t[10] !== n ? (g = u.jsx(R, {
            "data-testid": void 0,
            items: m,
            target: "bottom"
        }), t[9] = m, t[10] = n, t[11] = g) : g = t[11];
        var h;
        t[12] !== c || t[13] !== n ? (h = u.jsx(R, {
            "data-testid": void 0,
            items: c,
            target: "bottom-left"
        }), t[12] = c, t[13] = n, t[14] = h) : h = t[14];
        var y;
        t[15] !== d || t[16] !== n ? (y = u.jsx(R, {
            "data-testid": void 0,
            items: d,
            target: "bottom-right"
        }), t[15] = d, t[16] = n, t[17] = y) : y = t[17];
        var C;
        return t[18] !== _ || t[19] !== g || t[20] !== h || t[21] !== y ? (C = u.jsxs(r("BaseContextualLayer.react"), {
            contextRef: s,
            children: [_, g, h, y]
        }), t[18] = _, t[19] = g, t[20] = h, t[21] = y, t[22] = C) : C = t[22], C
    }

    function S(e) {
        switch (e) {
            case "center":
                return y.centerContainer;
            case "bottom-left":
                return y.bottomLeftContainer;
            case "bottom-right":
                return y.bottomRightContainer;
            case "bottom":
            default:
                return y.bottomContainer
        }
    }

    function R(t) {
        var n = o("react-compiler-runtime").c(8),
            a = t["data-testid"],
            i = t.items,
            l = t.target;
        if (i.length > 0) {
            var s;
            n[0] !== l ? (s = (e || (e = r("stylex"))).props(S(l)), n[0] = l, n[1] = s) : s = n[1];
            var c;
            n[2] !== i ? (c = i.map(L), n[2] = i, n[3] = c) : c = n[3];
            var d;
            return n[4] !== a || n[5] !== s || n[6] !== c ? (d = u.jsx("div", babelHelpers.extends({}, s, {
                "data-testid": void 0,
                children: c
            })), n[4] = a, n[5] = s, n[6] = c, n[7] = d) : d = n[7], d
        }
        return null
    }

    function L(e) {
        var t = e.config,
            n = e.toast;
        return u.jsx(b, {
            config: t,
            toast: n
        }, t.key)
    }
    L.displayName = L.name + " [from " + i.id + "]";

    function E(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.config,
            a = e.isVisible,
            i = e.toast,
            l = n == null ? void 0 : n.onImpressionCallback,
            s;
        t[0] !== l ? (s = {
            onImpressionStart: l
        }, t[0] = l, t[1] = s) : s = t[1];
        var c = r("useSinglePartialViewImpression")(s),
            d;
        return t[2] !== n.key || t[3] !== n.onAfterHide || t[4] !== a || t[5] !== i.actionComponent || t[6] !== i.icon || t[7] !== i.message || t[8] !== i.messageSecondary || t[9] !== i.target || t[10] !== c ? (d = u.jsx(r("IGDSPrivateToast.react"), {
            actionComponent: i.actionComponent,
            "data-testid": void 0,
            icon: i.icon,
            isVisible: a,
            message: i.message,
            messageSecondary: i.messageSecondary,
            onClose: n.onAfterHide,
            ref: c,
            target: i.target
        }), t[2] = n.key, t[3] = n.onAfterHide, t[4] = a, t[5] = i.actionComponent, t[6] = i.icon, t[7] = i.message, t[8] = i.messageSecondary, t[9] = i.target, t[10] = c, t[11] = d) : d = t[11], d
    }

    function k(e) {
        return e.actionComponent != null
    }
    l.default = v
}), 98)
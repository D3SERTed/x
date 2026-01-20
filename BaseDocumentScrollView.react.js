__d("BaseDocumentScrollView.react", ["BaseViewHideable.react", "HiddenSubtreeContext", "HiddenSubtreeContextProvider.react", "react", "usePrevious", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["contextKey", "detached", "detachedDefaultValue", "disableNavigationScrollReset", "hiddenWhenDetached", "isHiddenSubtreeContextHidden", "maintainScrollForContext", "onInitialScroll", "resetScrollOnMount"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useContext,
        p = c.useLayoutEffect,
        _ = c.useRef,
        f = c.useState,
        g = {
            detached: {
                MsOverflowStyle: "x1pq812k",
                height: "x5yr21d",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                overflowX: "xw2csxc",
                overflowY: "x1odjw0f",
                position: "xixxii4",
                scrollbarWidth: "x1rohswg",
                top: "x13vifvy",
                width: "xh8yej3",
                "::-webkit-scrollbar_display": "xfk6m8",
                "::-webkit-scrollbar_height": "x1yqm8si",
                "::-webkit-scrollbar_width": "xjx87ck",
                $$css: !0
            }
        },
        h = new Map,
        y = new Set,
        C = null;

    function b(e, t) {
        return !!(e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING)
    }

    function v() {
        var e = null;
        return h.forEach(function(t, n) {
            (e == null || e != null && n != null && b(e, n) && !y.has(n)) && (e = n)
        }), e
    }

    function S(e) {
        return C == null || b(C, e)
    }

    function R(n) {
        var o = n.contextKey,
            a = o === void 0 ? null : o,
            i = n.detached,
            l = i === void 0 ? !1 : i,
            s = n.detachedDefaultValue,
            c = s === void 0 ? !1 : s,
            b = n.disableNavigationScrollReset,
            R = b === void 0 ? !1 : b,
            L = n.hiddenWhenDetached,
            E = L === void 0 ? !1 : L,
            k = n.isHiddenSubtreeContextHidden,
            I = k === void 0 ? !1 : k,
            T = n.maintainScrollForContext,
            D = T === void 0 ? !1 : T,
            x = n.onInitialScroll,
            $ = n.resetScrollOnMount,
            P = $ === void 0 ? !0 : $,
            N = babelHelpers.objectWithoutPropertiesLoose(n, e),
            M = _(),
            w = _({
                x: 0,
                y: 0
            }),
            A = r("useStable")(function() {
                return {}
            }),
            F = r("usePrevious")(a),
            O = f(c),
            B = O[0],
            W = O[1],
            q = f({
                x: 0,
                y: 0
            }),
            U = q[0],
            V = q[1],
            H = r("usePrevious")(B),
            G = m(r("HiddenSubtreeContext")),
            z = G.hidden;
        p(function() {
            var e = M.current;
            if (e != null) {
                if (S(e)) {
                    if (C != null) {
                        var t = h.get(C);
                        t && t(!1)
                    }
                    C = e
                } else W(!0);
                return h.set(e, function(e) {
                        e || V(babelHelpers.extends({}, w.current)), W(!e)
                    }),
                    function() {
                        if (h.delete(e), C === e && (C = v(), C != null)) {
                            var t = h.get(C);
                            t && t(!0)
                        }
                    }
            }
        }, []);
        var j = d(function(e, n) {
            t.scrollTo && t.scrollTo(e, n), typeof x == "function" && x(e, n)
        }, [x]);
        p(function() {
            (P || H != null) && !B && B !== H && j(U.x, U.y)
        }, [B, U, H, j, P]), p(function() {
            if ((P || F != null) && a !== F) {
                var e = D && a != null && a in A ? A[a] : {
                    x: 0,
                    y: 0
                };
                B ? V(e) : R !== !0 && j(e.x, e.y)
            }
        }, [a, A, B, D, F, j, P, R]), p(function() {
            if (!B) {
                var e = function() {
                    var e = t.pageXOffset,
                        n = t.pageYOffset;
                    w.current = {
                        x: e,
                        y: n
                    }, a != null && (A[a] = {
                        x: e,
                        y: n
                    })
                };
                return window.addEventListener("scroll", e, {
                        passive: !0
                    }),
                    function() {
                        return window.removeEventListener("scroll", e)
                    }
            }
        }, [B, a, A]), p(function() {
            var e = M.current;
            if (e != null) {
                if (z) {
                    if (y.add(e), !B && (W(!0), C = v(), C != null)) {
                        var t = h.get(C);
                        t && t(!0)
                    }
                    return function() {
                        y.delete(e)
                    }
                } else if (B && e !== C && e === v()) {
                    if (C != null) {
                        var n = h.get(C);
                        n && n(!1)
                    }
                    C = e;
                    var r = h.get(C);
                    r && r(!0)
                }
            }
        }, [B, z]);
        var K = l || B,
            Q = E,
            X = B && !E;
        return p(function() {
            var e = M.current;
            X && e != null && (e.scrollTop = U.y)
        }, [U.y, X]), u.jsx(r("HiddenSubtreeContextProvider.react"), {
            ignoreParent: !0,
            isBackgrounded: K,
            isHidden: I || Q,
            isVisibleForAnimation: !Q,
            children: u.jsx(r("BaseViewHideable.react"), babelHelpers.extends({}, N, {
                hidden: Q
            }, X && {
                "aria-hidden": !0,
                id: "scrollview",
                style: {
                    left: -U.x
                },
                xstyle: g.detached
            }, {
                ref: M
            }))
        })
    }
    R.displayName = R.name + " [from " + i.id + "]", l.default = R
}), 98)
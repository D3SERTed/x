__d("PolarisIGCoreSheet.react", ["cx", "PolarisBodyScrollLock.react", "PolarisIGCoreModalBackdrop.react", "PolarisIGCoreSheetContext.react", "PolarisIGCoreSheetDragBar.react", "polarisGetAppPlatform", "react", "usePolarisViewport"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useCallback,
        m = c.useEffect,
        p = c.useRef,
        _ = c.useState,
        f = 300,
        g = 28;

    function h(e) {
        var t = e.allowScrolling,
            n = t === void 0 ? !0 : t,
            a = e.children,
            i = e["data-testid"],
            l = e.isVisible,
            s = l === void 0 ? !0 : l,
            c = e.onClose,
            h = e.shouldClose,
            y = h === void 0 ? !1 : h,
            C = e.shouldDisablePopInAnimation,
            b = C === void 0 ? !1 : C,
            v = e.stops,
            S = v === void 0 ? ["auto"] : v,
            R = e.transparent,
            L = R === void 0 ? !1 : R,
            E = r("usePolarisViewport")(),
            k = E.height,
            I = p(),
            T = _(!0),
            D = T[0],
            x = T[1],
            $ = p(null),
            P = p(null),
            N = p([]),
            M = p(!1),
            w = _(k),
            A = w[0],
            F = w[1],
            O = _(A !== 0),
            B = O[0],
            W = O[1],
            q = function(t) {
                return N.current.reduce(function(e, n) {
                    return Math.abs(n - t) < Math.abs(e - t) ? n : e
                }, 1 / 0)
            };
        m(function() {
            !B && k !== 0 && (F(k), W(!0))
        }, [B, A, k]), m(function() {
            var e;
            if (B) {
                var t = ((e = I.current) == null ? void 0 : e.scrollHeight) || 0,
                    n = k - t - g;
                N.current = [].concat(S, ["0%"]).map(function(e) {
                    if (typeof e == "string") {
                        if (e === "auto") return n;
                        if (e.slice(-1) === "%") {
                            var t = 1 - Number(e.slice(0, -1)) / 100;
                            return Math.ceil(t * k)
                        }
                    } else if (typeof e == "number") return e < 0 ? -1 * e : k - e - g;
                    throw new Error('IGCoreSheet: Unknown stop value "' + e + '"')
                }).map(function(e) {
                    return Math.max(0, Math.min(e, k))
                }), F(q(A))
            }
        }, [].concat(S, [B, k])), m(function() {
            if (s) {
                var e = N.current,
                    t = e[0];
                F(t)
            }
        }, [s]);
        var U = d(function(e) {
                $.current = e.touches[0].screenY, P.current = A, x(!1)
            }, [A]),
            V = d(function(e) {
                if (!($.current == null || P.current == null || !M.current)) {
                    var t = e.touches[0].screenY,
                        n = $.current - t;
                    F(P.current - n), e.preventDefault()
                }
            }, []);
        m(function() {
            return document.addEventListener("touchmove", V, {
                    passive: !1
                }),
                function() {
                    return document.removeEventListener("touchmove", V)
                }
        }, [V]);
        var H = function() {
                var e = q(A);
                x(!0), F(e), A >= k ? c() : e >= k && window.setTimeout(function() {
                    c()
                }, f), $.current = null
            },
            G = d(function() {
                x(!0), F(k), window.setTimeout(function() {
                    c()
                }, f)
            }, [c, k]);
        m(function() {
            y && G()
        }, [G, y]);
        var z = k - A - g,
            j = s && o("polarisGetAppPlatform").isIOS(),
            K = o("PolarisBodyScrollLock.react").useBodyScrollLock(j, n);
        return u.jsx(r("PolarisIGCoreSheetContext.react").Provider, {
            value: M,
            children: u.jsx(r("PolarisIGCoreModalBackdrop.react"), {
                isVisible: s,
                justifyContent: "flex-start",
                onClose: G,
                onTouchEnd: H,
                onTouchStart: U,
                overflow: "hidden",
                children: u.jsxs("div", {
                    className: "_ac7o" + (L === !0 ? " _ac7p" : ""),
                    "data-testid": void 0,
                    ref: K,
                    style: {
                        animation: b ? "none" : "",
                        transform: "translateY(" + A + "px)",
                        transition: D && !b ? "transform " + f / 1e3 + "s ease" : ""
                    },
                    children: [u.jsx(r("PolarisIGCoreSheetDragBar.react"), {}), u.jsx("div", {
                        className: "_ac7q",
                        ref: I,
                        style: {
                            height: z + "px"
                        },
                        children: typeof a == "function" ? a(z) : a
                    })]
                })
            })
        })
    }
    h.displayName = h.name + " [from " + i.id + "]", l.default = h
}), 98)
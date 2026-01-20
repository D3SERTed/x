__d("useViewportDuration", ["BaseViewportMarginsContext", "CometVisibilityUserActivityMonitor", "HiddenSubtreePassiveContext", "Run", "getIntersectionMarginFromViewportMargin", "getStyleProperty", "gkx", "intersectionObserverEntryIsIntersecting", "nullIntersectionObserverEntryLogger", "react", "useDoubleEffectHack_DO_NOT_USE_THIS_IS_TRACKED", "useIntersectionObserver"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useContext,
        d = s.useLayoutEffect,
        m = s.useMemo,
        p = s.useRef,
        _ = function(t) {
            return t.target == null ? null : r("getStyleProperty")(t.target, "opacity") === "0" ? "TARGET_TRANSPARENT" : r("getStyleProperty")(t.target, "visibility") === "hidden" ? "TARGET_HIDDEN" : null
        },
        f = function(t) {
            return t.boundingClientRect && (t.boundingClientRect.height === 0 || t.boundingClientRect.width === 0)
        };

    function g(e) {
        var t, n, a, i = arguments,
            l, s, g = e.onHidden,
            h = e.onIntersection,
            y = e.onVisibilityDurationUpdated,
            C = e.onVisible,
            b = e.options,
            v = b === void 0 ? {} : b,
            S = e.threshold,
            R = (t = v.hiddenWhenZeroArea) != null ? t : !1,
            L = (n = v.hiddenWhenCSSStyleHidden) != null ? n : !1,
            E = (a = v.isEntryInViewport) != null ? a : r("intersectionObserverEntryIsIntersecting"),
            k = p(null),
            I = p(!1),
            T = p(null),
            D = p(null),
            x = p(null),
            $ = c(r("HiddenSubtreePassiveContext")),
            P = v.activityMonitorOverride !== void 0 ? v.activityMonitorOverride : r("CometVisibilityUserActivityMonitor"),
            N = u(function(e) {
                if (P && !P.isUserActive()) return "USER_INACTIVE";
                var t = $.getCurrentState();
                if (t.hidden) return "PUSH_VIEW_HIDDEN";
                if (t.backgrounded) return "BACKGROUNDED";
                if (I.current === !1) return "NOT_IN_VIEWPORT";
                if (R === !0 && f(e)) return "TARGET_SIZE_0";
                if (L === !0) {
                    var n = _(e);
                    if (n !== null) return n
                }
                return null
            }, [P, $, L, R]),
            M = u(function(e) {
                return N(e) === null
            }, [N]),
            w = u(function(e, t, n) {
                var r = k.current != null;
                if (!r && n) {
                    var o = Date.now();
                    k.current = o, C != null && t != null && C({
                        entry: t,
                        visibleTime: o
                    })
                } else if (r && !n) {
                    var a, i = (a = k.current) != null ? a : 0,
                        l = Date.now();
                    if (g != null) {
                        var s = e || t && N(t) || "UNKNOWN";
                        g({
                            entry: t,
                            hiddenReason: s,
                            hiddenTime: l,
                            visibleDuration: l - i,
                            visibleTime: i
                        })
                    }
                    k.current = null
                }
            }, [N, g, y, C]),
            A = p(w);
        d(function() {
            A.current = w
        }, [w]), r("useDoubleEffectHack_DO_NOT_USE_THIS_IS_TRACKED")(function() {
            return function() {
                A.current("COMPONENT_UNMOUNTED", null, !1), T.current != null && (T.current(), T.current = null), x.current != null && (x.current.remove(), x.current = null), D.current != null && (D.current.remove(), D.current = null)
            }
        }, []);
        var F = u(function(e) {
                r("nullIntersectionObserverEntryLogger")(e, "IntersectionObserverEntry is null. num_arguments=" + i.length);
                var t = I.current = E(e);
                h && h({
                    entry: e,
                    isElementVisible: M(e)
                }), T.current == null ? t && (T.current = P && P.subscribe(function(t) {
                    return A.current("USER_INACTIVE", e, M(e))
                }), x.current = $.subscribeToChanges(function(t) {
                    return A.current(t.hidden ? "PUSH_VIEW_HIDDEN" : "BACKGROUNDED", e, M(e))
                }), D.current != null && D.current.remove(), D.current = o("Run").onBeforeUnload(function(e) {
                    A.current("PAGE_UNLOAD", null, !1)
                }, !1)) : t || (T.current != null && (T.current(), T.current = null), x.current && (x.current.remove(), x.current = null), D.current != null && (D.current.remove(), D.current = null)), A.current(null, e, M(e))
            }, [M, P, $, E, h]),
            O = c(r("BaseViewportMarginsContext")),
            B = m(function() {
                return {
                    bottom: O.bottom + 1,
                    left: O.left + 1,
                    right: O.right + 1,
                    top: O.top + 1
                }
            }, [O.bottom, O.left, O.right, O.top]),
            W = (l = v.root) != null ? l : null,
            q = (s = v.rootMargin) != null ? s : r("getIntersectionMarginFromViewportMargin")(B);
        return r("useIntersectionObserver")(F, {
            root: W,
            rootMargin: q,
            scrollMargin: v.scrollMargin,
            threshold: S
        })
    }
    l.default = g
}), 98)
__d("BaseTooltipGroup.react", ["BaseAnchorPositioningUtils", "BaseTooltipTargetWrapper.react", "FBLogger", "react", "useBaseAnchorElement", "useDelayedState", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["disabled", "hideDelayMs", "showDelayMs", "children", "forceInlineDisplay", "onVisibilityChange", "persistAfterClick"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useContext,
        p = c.useId,
        _ = c.useMemo,
        f = c.useRef,
        g = c.useState,
        h = u.createContext(null);

    function y(e) {
        var t = e.children,
            n = e.tooltipImpl,
            o = r("useDelayedState")(!1),
            a = o[0],
            i = o[1],
            l = g(null),
            s = l[0],
            c = l[1],
            d = p(),
            m = _(function() {
                return {
                    activeContentKey: s,
                    isVisible: a,
                    onHide: function(t, n) {
                        i(!1, t, n)
                    },
                    onShow: function(t, n, r) {
                        c(t), i(!0, n, r)
                    },
                    tooltipIdentifier: d,
                    tooltipImpl: n
                }
            }, [s, a, d, n, i]);
        return u.jsx(h.Provider, {
            value: m,
            children: t
        })
    }
    y.displayName = y.name + " [from " + i.id + "]";
    var C = 0,
        b = {};

    function v() {
        return "tooltip-" + C++
    }

    function S(t) {
        var n, a = t.disabled,
            i = a === void 0 ? !1 : a,
            l = t.hideDelayMs,
            s = t.showDelayMs,
            c = t.children,
            p = t.forceInlineDisplay,
            _ = t.onVisibilityChange,
            g = t.persistAfterClick,
            y = babelHelpers.objectWithoutPropertiesLoose(t, e),
            C = r("useStable")(v),
            S = f(null),
            R = (n = m(h)) != null ? n : b,
            L = r("useBaseAnchorElement")(),
            E = L[0],
            k = L[1],
            I = L[2],
            T = R.activeContentKey,
            D = R.isVisible,
            x = D === void 0 ? !1 : D,
            $ = R.onHide,
            P = R.onShow,
            N = R.tooltipIdentifier,
            M = R.tooltipImpl,
            w = d(function() {
                !i && P && P(C, s, _)
            }, [i, P, C, s, _]),
            A = d(function() {
                $ && $(l, _)
            }, [l, $, _]);
        R == null && r("FBLogger")("comet_ui").mustfix("BaseTooltipGroup: Cannot render a BaseTooltipGroupChild component outside of a BaseTooltipGroup component.");
        var F = o("BaseAnchorPositioningUtils").passesAnchorPositionExperiment(),
            O = F ? {
                ref: I,
                xstyle: k
            } : {
                ref: S
            },
            B = F ? babelHelpers.extends({
                anchorPosName: E,
                anchorPosRef: I
            }, y) : y;
        return u.jsxs(r("BaseTooltipTargetWrapper.react"), babelHelpers.extends({}, O, {
            forceInlineDisplay: p,
            onHide: A,
            onShow: w,
            persistAfterClick: g,
            tooltipIdentifier: x && T === C ? N : void 0,
            children: [typeof c == "function" ? c(N) : c, M != null && C === T && u.jsx(M, babelHelpers.extends({}, B, {
                contentKey: C,
                contextRef: S,
                id: x ? N : void 0,
                isVisible: x
            }))]
        }))
    }
    S.displayName = S.name + " [from " + i.id + "]", l.Context = h, l.Container = y, l.Child = S
}), 98)
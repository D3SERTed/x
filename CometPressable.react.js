__d("CometPressable.react", ["BaseButton.react", "BaseDisabledContext", "BaseLink.react", "CometPressableOverlay.react", "asyncToGeneratorRuntime", "gkx", "react", "stylex", "useCometPressableBehavior", "useCometPressableContextMenu", "useCometPressableEventStates", "useCometPressableStyles", "useMergeRefs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["allowClickEventPropagation", "children", "cursorDisabled", "xstyle", "disabled", "display", "expanding", "hideFocusOverlay", "isUsingCustomFocusRing", "hideHoverOverlay", "isContainerTarget", "linkProps", "onFocusChange", "onFocusIn", "onFocusOut", "onFocusVisibleChange", "onHoverChange", "onHoverIn", "onHoverMove", "onHoverOut", "onPress", "onPressAction", "onPressChange", "onPressIn", "onPressOut", "preventContextMenu", "overlayDisabled", "overlayOffset", "overlayFocusRingPosition", "overlayFocusVisibleStyle", "overlayHoveredStyle", "overlayPressedStyle", "overlayFocused", "overlayRadius", "overlayXStyle", "suppressFocusRing", "testOnly_pressed", "testid", "pressedStyleValue", "style", "dynamicHoverTiltAngle", "dynamicHoverTranslationPercent", "showDynamicHover"],
        u = ["url"],
        c, d, m = d || (d = o("react")),
        p = d,
        _ = p.startTransition,
        f = p.useCallback,
        g = p.useRef,
        h = r("gkx")("4");

    function y(t) {
        var a = t.ref,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = i.allowClickEventPropagation,
            d = i.children,
            p = i.cursorDisabled,
            y = p === void 0 ? !1 : p,
            C = i.xstyle,
            b = i.disabled,
            v = b === void 0 ? !1 : b,
            S = i.display,
            R = i.expanding,
            L = R === void 0 ? S === "block" : R,
            E = i.hideFocusOverlay,
            k = E === void 0 ? !1 : E,
            I = i.isUsingCustomFocusRing,
            T = I === void 0 ? !1 : I,
            D = i.hideHoverOverlay,
            x = D === void 0 ? !1 : D,
            $ = i.isContainerTarget,
            P = $ === void 0 ? !1 : $,
            N = i.linkProps,
            M = i.onFocusChange,
            w = i.onFocusIn,
            A = i.onFocusOut,
            F = i.onFocusVisibleChange,
            O = i.onHoverChange,
            B = i.onHoverIn,
            W = i.onHoverMove,
            q = i.onHoverOut,
            U = i.onPress,
            V = i.onPressAction,
            H = i.onPressChange,
            G = i.onPressIn,
            z = i.onPressOut,
            j = i.preventContextMenu,
            K = i.overlayDisabled,
            Q = K === void 0 ? !1 : K,
            X = i.overlayOffset,
            Y = i.overlayFocusRingPosition,
            J = i.overlayFocusVisibleStyle,
            Z = i.overlayHoveredStyle,
            ee = i.overlayPressedStyle,
            te = i.overlayFocused,
            ne = te === void 0 ? !1 : te,
            re = i.overlayRadius,
            oe = i.overlayXStyle,
            ae = i.suppressFocusRing,
            ie = ae === void 0 ? !1 : ae,
            le = i.testOnly_pressed,
            se = le === void 0 ? !1 : le,
            ue = i.testid,
            ce = i.pressedStyleValue,
            de = i.style,
            me = i.dynamicHoverTiltAngle,
            pe = i.dynamicHoverTranslationPercent,
            _e = i.showDynamicHover,
            fe = babelHelpers.objectWithoutPropertiesLoose(i, s),
            ge = g(null),
            he = r("useMergeRefs")(a, ge),
            ye = o("BaseDisabledContext").useBaseDisabledContext(),
            Ce = ye === !0 || v,
            be = f(function(e) {
                U && U(e), !e.defaultPrevented && V != null && _(n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    yield V()
                }))
            }, [U, V]),
            ve = U != null || V != null ? be : void 0,
            Se = r("useCometPressableEventStates")({
                onFocusChange: M,
                onFocusVisibleChange: F,
                onHoverChange: O,
                onPressChange: H,
                ref: ge,
                testOnly_pressed: se
            }),
            Re = Se.focused,
            Le = Se.focusVisible,
            Ee = Se.hovered,
            ke = Se.onFocusChangeHandler,
            Ie = Se.onFocusVisibleChangeHandler,
            Te = Se.onHoverChangeHandler,
            De = Se.onPressChangesHandler,
            xe = Se.pressed,
            $e = {
                onBlur: A,
                onClick: h ? ve : U,
                onFocus: w,
                onFocusChange: ke,
                onFocusVisibleChange: Ie,
                onHoverChange: Te,
                onHoverEnd: q,
                onHoverMove: W,
                onHoverStart: B,
                onPressChange: De,
                onPressEnd: z,
                onPressStart: G
            },
            Pe = r("useCometPressableStyles")({
                cursorDisabled: y,
                disabled: Ce,
                display: S,
                expanding: L,
                focused: Re,
                focusVisible: Le,
                hideFocusOverlay: k,
                hovered: Ee,
                isLink: N != null,
                overlayDisabled: Q,
                overlayFocusRingPosition: Y,
                pressed: xe,
                pressedStyleValue: ce,
                suppressFocusRing: ie,
                xstyle: C
            }),
            Ne = Pe.pressedStyle,
            Me = Pe.xstyle;
        r("useCometPressableContextMenu")({
            isContainerTarget: P,
            linkProps: N,
            localRef: ge,
            onContextMenu: fe.onContextMenu,
            preventContextMenu: j
        });
        var we = r("useCometPressableBehavior")(),
            Ae = we.isPlaceholder,
            Fe = we.suppressInteractiveElements,
            Oe = Q ? null : m.jsx(r("CometPressableOverlay.react"), {
                focusRingPosition: Y,
                focusVisible: !k && (Le || ne),
                focusVisibleStyle: J,
                hovered: !x && Ee,
                hoveredStyle: Z,
                offset: X,
                pressed: xe,
                pressedStyle: ee,
                radius: re,
                showFocusRing: !T,
                xstyle: oe
            }),
            Be = typeof d == "function" ? d({
                disabled: Ce,
                focused: Re,
                focusVisible: Le,
                hovered: Ee,
                overlay: Oe,
                pressed: xe
            }) : m.jsxs(m.Fragment, {
                children: [d, Oe]
            }),
            We = babelHelpers.extends({}, de, Ne);
        if (Fe) {
            var qe = S === "inline" ? "span" : "div";
            return m.jsx(qe, babelHelpers.extends({
                display: S === "inline" ? S : "block",
                preventContextMenu: j
            }, fe, {
                className: (c || (c = r("stylex")))(Me),
                "data-testid": void 0,
                ref: he,
                style: We,
                children: Be
            }))
        }
        if (N != null) {
            var Ue = N.url,
                Ve = babelHelpers.objectWithoutPropertiesLoose(N, u),
                He = babelHelpers.extends({}, Ve, {
                    href: Ue
                });
            return m.jsx(r("BaseLink.react"), babelHelpers.extends({}, $e, fe, He, {
                brid: N.brid,
                disabled: Ce,
                display: S === "inline" ? S : "block",
                fbclid: N.fbclid,
                preventContextMenu: j,
                ref: he,
                style: We,
                suppressFocusRing: !0,
                testid: void 0,
                xstyle: Me,
                children: Be
            }))
        }
        return m.jsx(r("BaseButton.react"), babelHelpers.extends({}, $e, fe, {
            allowClickEventPropagation: l,
            disabled: Ce,
            display: S === "inline" ? S : "block",
            preventContextMenu: j,
            ref: he,
            style: We,
            suppressFocusRing: !0,
            testid: void 0,
            xstyle: Me,
            children: Be
        }))
    }
    y.displayName = y.name + " [from " + i.id + "]", l.default = y
}), 98)
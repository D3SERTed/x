__d("BaseButton.react", ["BaseButtonPopoverContext", "Pressable.react", "PressableText.react", "react", "useFeedPressEventHandler"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;

    function c(e) {
        var t = e.ref,
            n = e.allowClickEventPropagation,
            o = e["aria-activedescendant"],
            a = e["aria-checked"],
            i = e["aria-controls"],
            l = e["aria-current"],
            c = e["aria-describedby"],
            d = e["aria-expanded"],
            m = e["aria-haspopup"],
            p = e["aria-hidden"],
            _ = e["aria-invalid"],
            f = e["aria-label"],
            g = e["aria-labelledby"],
            h = e["aria-pressed"],
            y = e["aria-selected"],
            C = e.children,
            b = e.disabled,
            v = b === void 0 ? !1 : b,
            S = e.display,
            R = S === void 0 ? "inline" : S,
            L = e.focusable,
            E = e.id,
            k = e.label,
            I = e.onBlur,
            T = e.onClick,
            D = e.onContextMenu,
            x = e.onFocus,
            $ = e.onFocusChange,
            P = e.onFocusVisibleChange,
            N = e.onHoverChange,
            M = e.onHoverEnd,
            w = e.onHoverMove,
            A = e.onHoverStart,
            F = e.onPressChange,
            O = e.onPressEnd,
            B = e.onPressStart,
            W = e.preventContextMenu,
            q = e.role,
            U = e.style,
            V = e.suppressFocusRing,
            H = e.suppressHydrationWarning,
            G = e.testid,
            z = e.testOnly_pressed,
            j = z === void 0 ? !1 : z,
            K = e.xstyle,
            Q = q,
            X = Q !== "none" ? f != null ? f : k : void 0,
            Y = t,
            J = T,
            Z = B,
            ee = D;
        J = r("useFeedPressEventHandler")(T), Z = r("useFeedPressEventHandler")(B), ee = r("useFeedPressEventHandler")(D);
        var te = u(r("BaseButtonPopoverContext")),
            ne = {
                accessibilityLabel: X,
                accessibilityRelationship: {
                    activedescendant: o,
                    controls: i,
                    current: l,
                    describedby: c,
                    haspopup: te != null && m == null ? te.haspopup : m,
                    labelledby: g
                },
                accessibilityState: {
                    checked: a,
                    disabled: v,
                    expanded: te != null && d == null ? te.expanded : d,
                    hidden: p,
                    invalid: _,
                    pressed: h,
                    selected: y
                },
                disabled: v,
                forwardedRef: Y,
                nativeID: E,
                onBlur: I,
                onContextMenu: ee,
                onFocus: x,
                onFocusChange: $,
                onFocusVisibleChange: P,
                onHoverChange: N,
                onHoverEnd: M,
                onHoverMove: w,
                onHoverStart: A,
                onPress: J,
                onPressChange: F,
                onPressEnd: O,
                onPressStart: Z,
                preventContextMenu: W,
                style: U,
                suppressHydrationWarning: H,
                testID: G,
                testOnly_state: {
                    disabled: !1,
                    focused: !1,
                    focusVisible: !1,
                    hovered: !1,
                    pressed: j
                },
                xstyle: K
            };
        if (R === "block") {
            var re = Q === "menuitem" || Q === "menuitemradio" || Q === "none" || Q === "gridcell" || Q === "switch" || Q === "combobox" || Q === "checkbox" || Q === "tab" || Q === "radio" || Q === "option" ? Q : "button";
            return s.jsx(r("Pressable.react"), babelHelpers.extends({}, ne, {
                accessibilityRole: re,
                allowClickEventPropagation: n,
                suppressFocusRing: V,
                tabbable: L,
                children: C
            }))
        } else {
            var oe = Q === "combobox" || Q === "menuitem" || Q === "menuitemcheckbox" || Q === "menuitemradio" || Q === "option" || Q === "none" || Q === "link" || Q === "tab" ? Q : "button";
            return s.jsx(r("PressableText.react"), babelHelpers.extends({
                focusable: L
            }, ne, {
                accessibilityRole: oe,
                direction: "none",
                suppressFocusRing: V,
                children: C
            }))
        }
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)
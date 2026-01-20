__d("BaseStyledButtonImpl.react", ["BaseRow.react", "BaseRowItem.react", "CometPressable.react", "react", "react-strict-dom", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["addOnAbsolute", "addOnEnd", "addOnStart", "content", "contentXstyle", "cursorDisabled", "disabled", "display", "focusable", "icon", "id", "linkProps", "onFocusIn", "onFocusOut", "onHoverIn", "onHoverOut", "onPress", "onPressAction", "onPressIn", "onPressOut", "overlayDisabled", "overlayHoveredStyle", "overlayPressedStyle", "padding", "size", "suppressHydrationWarning", "testid", "testOnly_pressed", "xstyle"],
        u, c, d = c || (c = o("react")),
        m = c.useRef,
        p = .96,
        _ = 10,
        f = {
            button: {
                boxSizing: "x9f619",
                display: "x3nfvp2",
                flexDirection: "xdt5ytf",
                justifyContent: "xl56j7k",
                position: "x1n2onr6",
                width: "xh8yej3",
                $$css: !0
            },
            content: {
                borderStartStartRadius: "x14ldlfn",
                borderStartEndRadius: "x1b1wa69",
                borderEndEndRadius: "xws8118",
                borderEndStartRadius: "x5fzff1",
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
                boxSizing: "x9f619",
                paddingInlineEnd: "xpdmqnj",
                paddingInlineStart: "x1g0dm76",
                $$css: !0
            },
            disabled: {
                backgroundColor: "xwcfey6",
                $$css: !0
            },
            item: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                flexShrink: "x2lah0s",
                marginInlineEnd: "xsqbvy7",
                marginInlineStart: "xb9jzoj",
                $$css: !0
            },
            offset: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                justifyContent: "xl56j7k",
                marginInlineEnd: "x14ayic",
                marginInlineStart: "xwyz465",
                width: "x1e0frkt",
                $$css: !0
            },
            paddingWide: {
                paddingInlineEnd: "xp48ta0",
                paddingInlineStart: "xtssl2i",
                $$css: !0
            },
            sizeLargeItem: {
                marginInlineEnd: "x10ksdce",
                marginInlineStart: "x16k4gxc",
                $$css: !0
            },
            sizeLargeOffset: {
                marginInlineEnd: "xf0ucvx",
                marginInlineStart: "xx2axb6",
                $$css: !0
            }
        },
        g = {
            keys: {
                alignSelf: null,
                cursor: null,
                flexBasis: null,
                flexGrow: null,
                flexShrink: null,
                height: null,
                justifySelf: null,
                marginBottom: null,
                marginInlineEnd: null,
                marginInlineStart: null,
                marginTop: null,
                maxHeight: null,
                maxWidth: null,
                minHeight: null,
                minWidth: null,
                position: null,
                width: null,
                $$css: !0
            }
        };

    function h(t) {
        var n = t.ref,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e),
            i = a.addOnAbsolute,
            l = a.addOnEnd,
            u = a.addOnStart,
            c = a.content,
            g = a.contentXstyle,
            h = a.cursorDisabled,
            y = a.disabled,
            b = y === void 0 ? !1 : y,
            v = a.display,
            S = v === void 0 ? "inline" : v,
            R = a.focusable,
            L = a.icon,
            E = a.id,
            k = a.linkProps,
            I = a.onFocusIn,
            T = a.onFocusOut,
            D = a.onHoverIn,
            x = a.onHoverOut,
            $ = a.onPress,
            P = a.onPressAction,
            N = a.onPressIn,
            M = a.onPressOut,
            w = a.overlayDisabled,
            A = a.overlayHoveredStyle,
            F = a.overlayPressedStyle,
            O = a.padding,
            B = O === void 0 ? "normal" : O,
            W = a.size,
            q = W === void 0 ? "medium" : W,
            U = a.suppressHydrationWarning,
            V = U === void 0 ? !1 : U,
            H = a.testid,
            G = a.testOnly_pressed,
            z = G === void 0 ? !1 : G,
            j = a.xstyle,
            K = babelHelpers.objectWithoutPropertiesLoose(a, s),
            Q = m(null),
            X = function(t) {
                if (Q.current != null) {
                    var e = Q.current;
                    e instanceof HTMLDivElement && (e.style.transform = "scale(" + Math.max(p, (e.offsetWidth - _) / e.offsetWidth) + ")")
                }
                typeof N == "function" && N(t)
            },
            Y = function(t) {
                if (Q.current != null) {
                    var e = Q.current;
                    e instanceof HTMLDivElement && (e.style.transform = "none")
                }
                typeof M == "function" && M(t)
            },
            J = C(j),
            Z = J[0],
            ee = J[1],
            te = [f.item, q === "large" && f.sizeLargeItem],
            ne = function(t) {
                var e = t.overlay;
                return d.jsxs(r("BaseRow.react"), {
                    align: "center",
                    ref: Q,
                    role: "none",
                    verticalAlign: "center",
                    xstyle: [f.content, B === "wide" && f.paddingWide, b && f.disabled, ee, g],
                    children: [d.jsxs(o("react-strict-dom").html.div, {
                        style: [f.offset, q === "large" && f.sizeLargeOffset],
                        children: [u != null ? d.jsx(r("BaseRowItem.react"), {
                            role: "none",
                            useDeprecatedStyles: !0,
                            xstyle: te,
                            children: u
                        }) : L != null ? d.jsx(r("BaseRowItem.react"), {
                            role: "none",
                            useDeprecatedStyles: !0,
                            xstyle: te,
                            children: L
                        }) : null, c != null ? d.jsx(r("BaseRowItem.react"), {
                            role: "none",
                            useDeprecatedStyles: !0,
                            xstyle: te,
                            children: c
                        }) : null, l != null ? d.jsx(r("BaseRowItem.react"), {
                            role: "none",
                            useDeprecatedStyles: !0,
                            xstyle: te,
                            children: l
                        }) : null]
                    }), e, i != null ? i : null]
                })
            };
        return d.jsx(r("CometPressable.react"), babelHelpers.extends({}, K, {
            cursorDisabled: h,
            disabled: b,
            display: S,
            focusable: R,
            id: E,
            linkProps: k,
            onFocusIn: I,
            onFocusOut: T,
            onHoverIn: D,
            onHoverOut: x,
            onPress: $,
            onPressAction: P,
            onPressIn: X,
            onPressOut: Y,
            overlayDisabled: w,
            overlayHoveredStyle: A,
            overlayPressedStyle: F,
            ref: n,
            suppressHydrationWarning: V,
            testOnly_pressed: z,
            testid: void 0,
            xstyle: [f.button, Z],
            children: ne
        }))
    }
    h.displayName = h.name + " [from " + i.id + "]";
    var y = new WeakMap;

    function C(e) {
        if (!e) return [{}, {}];
        var t = y.get(e);
        if (t != null) return t;
        var n = (u || (u = r("stylex"))).compose(e),
            o = {
                $$css: !0
            },
            a = {
                $$css: !0
            };
        for (var i in n) Object.keys(g.keys).includes(i) ? o[i] = n[i] : a[i] = n[i];
        var l = [o, a];
        return y.set(e, l), l
    }
    l.default = h
}), 98)
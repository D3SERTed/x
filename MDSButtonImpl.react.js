__d("MDSButtonImpl.react", ["BaseStyledButton.react", "BaseTheme.react", "CometContainerPressableContext", "FDSIcon.react", "MDSText.react", "emptyFunction", "gkx", "mergeRefs", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["addOnStart", "disabled", "icon", "isContainerTarget", "label", "labelIsHidden", "linkProps", "onFocusIn", "onFocusOut", "onHoverIn", "onHoverOut", "onPress", "onPressIn", "onPressOut", "padding", "reduceEmphasis", "size", "suppressHydrationWarning", "testid", "type"],
        u, c = u || (u = o("react")),
        d = u,
        m = d.useContext,
        p = d.useEffect,
        _ = d.useRef,
        f = {
            destructive: {
                backgroundColor: "xb4tp27",
                $$css: !0
            },
            disabled: {
                backgroundColor: "xwcfey6",
                $$css: !0
            },
            primary: {
                backgroundColor: "xtvsq51",
                $$css: !0
            },
            primaryDeemphasized: {
                backgroundColor: "x1hr4nm9",
                $$css: !0
            },
            secondary: {
                backgroundColor: "x1qhmfi1",
                $$css: !0
            },
            secondaryDeemphasized: {
                backgroundColor: "x1f3278h",
                $$css: !0
            },
            secondaryDeemphasized_DEPRECATED: {
                backgroundColor: "xjbqb8w",
                $$css: !0
            },
            sizeLarge: {
                height: "xc9qbxq",
                $$css: !0
            },
            sizeMedium: {
                height: "x10w6t97",
                $$css: !0
            },
            sizeSmall: {
                borderStartStartRadius: "xbjudin",
                borderStartEndRadius: "xnlwouz",
                borderEndEndRadius: "xpp8er5",
                borderEndStartRadius: "xs9wviy",
                height: "x1fgtraw",
                $$css: !0
            }
        },
        g = {
            dark: {
                "destructive-button-background": "rgba(235, 52, 52, 100)",
                "disabled-button-background": "var(--secondary-button-background)",
                "disabled-button-text": "rgba(155, 160, 168, 0.5)",
                "primary-button-background": "#429AFF",
                "secondary-button-background": "rgba(255, 255, 255, 0.19)"
            },
            light: {
                "destructive-button-background": "rgba(255, 41, 41, 100)",
                "disabled-button-background": "var(--secondary-button-background)",
                "disabled-button-text": "rgba(134, 142, 153, 0.5)",
                "primary-button-background": "#0A7CFF",
                "secondary-button-background": "rgba(0, 0, 0, 0.04)"
            },
            type: "VARIABLES"
        },
        h = {
            ":deemphasized": {
                iconColor: "highlight",
                textColor: "highlight"
            },
            ":disabled": {
                iconColor: "disabled",
                textColor: "disabled"
            },
            iconColor: "white",
            textColor: "white"
        },
        y = {
            ":deemphasized": {
                iconColor: "highlight",
                textColor: "highlight"
            },
            ":disabled": {
                iconColor: "disabled",
                textColor: "disabled"
            },
            iconColor: "primary",
            textColor: "secondary"
        };

    function C(e) {
        switch (e) {
            case "secondary":
                return y;
            case "destructive":
            case "primary":
            default:
                return h
        }
    }

    function b(e, t) {
        var n = t.disabled,
            r = t.reduceEmphasis,
            o = C(e);
        return (n ? o[":disabled"] : null) || (r ? o[":deemphasized"] : null) || o
    }

    function v(t) {
        var n, o = t.ref,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e),
            i = a.addOnStart,
            l = a.disabled,
            u = l === void 0 ? !1 : l,
            d = a.icon,
            h = a.isContainerTarget,
            y = h === void 0 ? !1 : h,
            C = a.label,
            v = a.labelIsHidden,
            S = v === void 0 ? !1 : v,
            R = a.linkProps,
            L = a.onFocusIn,
            E = a.onFocusOut,
            k = a.onHoverIn,
            I = a.onHoverOut,
            T = a.onPress,
            D = a.onPressIn,
            x = a.onPressOut,
            $ = a.padding,
            P = $ === void 0 ? "normal" : $,
            N = a.reduceEmphasis,
            M = N === void 0 ? !1 : N,
            w = a.size,
            A = w === void 0 ? 32 : w,
            F = a.suppressHydrationWarning,
            O = F === void 0 ? !1 : F,
            B = a.testid,
            W = a.type,
            q = W === void 0 ? "primary" : W,
            U = babelHelpers.objectWithoutPropertiesLoose(a, s),
            V = b(q, {
                disabled: u,
                reduceEmphasis: M
            }),
            H = V.iconColor,
            G = V.textColor,
            z = _(null),
            j = _(null),
            K = m(r("CometContainerPressableContext"));
        return p(function() {
            y && K && K.onMount({
                onContextMenu: r("emptyFunction"),
                onPress: function(t) {
                    var e = z.current;
                    e && e.click()
                },
                target: R == null ? void 0 : R.target,
                url: R == null ? void 0 : R.url
            }, j)
        }, [K, y, R == null ? void 0 : R.url, R == null ? void 0 : R.target]), c.jsx(r("BaseTheme.react"), {
            config: r("gkx")("5751") ? void 0 : g,
            style: {
                width: "100%"
            },
            children: c.jsx(r("BaseStyledButton.react"), babelHelpers.extends({}, U, {
                addOnStart: i,
                "aria-label": (n = U["aria-label"]) != null ? n : C,
                content: S ? null : c.jsx(r("MDSText.react"), {
                    color: G,
                    numberOfLines: 1,
                    type: "button2",
                    children: C
                }),
                contentXstyle: [A === 28 && f.sizeSmall, A === 32 && f.sizeMedium, A === 36 && f.sizeLarge],
                disabled: u,
                icon: d == null ? null : c.jsx(r("FDSIcon.react"), {
                    color: H,
                    icon: d,
                    size: 24
                }),
                linkProps: R,
                onFocusIn: L,
                onFocusOut: E,
                onHoverIn: k,
                onHoverOut: I,
                onPress: T,
                onPressIn: D,
                onPressOut: x,
                padding: P,
                ref: r("mergeRefs")(z, o),
                suppressHydrationWarning: O,
                testid: void 0,
                xstyle: [q === "primary" && f.primary, q === "secondary" && f.secondary, q === "destructive" && f.destructive, q === "secondary" && M ? r("gkx")("5751") ? f.secondaryDeemphasized : f.secondaryDeemphasized_DEPRECATED : null, q === "primary" && M && f.primaryDeemphasized, u && f.disabled]
            }))
        })
    }
    v.displayName = v.name + " [from " + i.id + "]", l.default = v
}), 98)
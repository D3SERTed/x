__d("FDSIcon.react", ["fbt", "BaseImage_DEPRECATED.react", "BaseIsDecorativeContext", "CometPressable.react", "CometSVGIcon.react", "IconSource", "ImageIconSource", "SVGIcon", "SVGIconSource", "TintableIconSource", "react", "stylex"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["ref"],
        u = ["alt", "color", "disabled", "disableOverlay_DEPRECATED", "draggable", "focusable", "hideHoverOverlay", "icon", "id", "isDecorative", "linkProps", "onHoverIn", "onHoverOut", "onPress", "onPressIn", "onPressOut", "size", "testid", "testOnly_pressed", "xstyle"],
        c, d, m = d || (d = o("react")),
        p = d.useMemo,
        _ = {
            button: {
                appearance: "xjyslct",
                backgroundColor: "xjbqb8w",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
                display: "x3nfvp2",
                marginTop: "xdj266r",
                marginInlineEnd: "x14z9mp",
                marginBottom: "xat24cr",
                marginInlineStart: "x1lziwak",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                position: "x1n2onr6",
                verticalAlign: "x3ajldb",
                "::after_borderStartStartRadius": "xrw4ojt",
                "::after_borderStartEndRadius": "xg6frx5",
                "::after_borderEndEndRadius": "xw872ko",
                "::after_borderEndStartRadius": "xhgbb2x",
                "::after_bottom": "x1xhcax0",
                "::after_content": "x1s928wv",
                "::after_insetInlineEnd": "x1o8326s",
                "::after_insetInlineStart": "x56lyyc",
                "::after_left": null,
                "::after_right": null,
                "::after_position": "x1j6awrg",
                "::after_top": "x1tfg27r",
                "::after_zIndex": "xitxdhh",
                $$css: !0
            },
            image: {
                verticalAlign: "x1b0d499",
                $$css: !0
            },
            imageContain: {
                objectFit: "xz74otr",
                $$css: !0
            },
            imageCover: {
                objectFit: "xl1xv1r",
                $$css: !0
            },
            pressed: {
                transform: "x1n5d1j9",
                $$css: !0
            }
        };

    function f(e) {
        if (e instanceof r("TintableIconSource") || e instanceof r("ImageIconSource") || e instanceof r("IconSource")) return e;
        if (typeof e == "object" && typeof e != "function" && e != null && e.$$typeof === "fb.tintableiconsource") {
            var t = e;
            return new(r("TintableIconSource"))(t.domain, t.src, t.size)
        }
        if (typeof e == "object" && typeof e != "function" && e != null && e.$$typeof === "fb.iconsource") {
            var n = e;
            return new(r("IconSource"))(n.domain, n.src, n.size)
        }
        if (typeof e == "object" && typeof e != "function" && e != null && e.$$typeof === "fb.imageiconsource") {
            var o = e;
            return new(r("ImageIconSource"))(o.src, o.width, o.height, o.resizeStrategy)
        }
        return e
    }

    function g(t) {
        "use no forget";
        var n, a = t.ref,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = i.alt,
            d = l === void 0 ? "" : l,
            g = i.color,
            C = g === void 0 ? "primary" : g,
            b = i.disabled,
            v = b === void 0 ? !1 : b,
            S = i.disableOverlay_DEPRECATED,
            R = S === void 0 ? !1 : S,
            L = i.draggable,
            E = i.focusable,
            k = i.hideHoverOverlay,
            I = k === void 0 ? !1 : k,
            T = i.icon,
            D = i.id,
            x = i.isDecorative,
            $ = x === void 0 ? !1 : x,
            P = i.linkProps,
            N = i.onHoverIn,
            M = i.onHoverOut,
            w = i.onPress,
            A = i.onPressIn,
            F = i.onPressOut,
            O = i.size,
            B = i.testid,
            W = i.testOnly_pressed,
            q = W === void 0 ? !1 : W,
            U = i.xstyle,
            V = babelHelpers.objectWithoutPropertiesLoose(i, u),
            H = f(T),
            G = O != null ? O : 8,
            z = w == null ? B : void 0,
            j = i.disabled === !0 ? "disabled" : C,
            K = w != null || P != null,
            Q = V["aria-label"],
            X = p(function() {
                return !K && (typeof Q == "string" || s.isFbtInstance(Q)) ? Q : $ ? "" : d
            }, [Q, $, K, d]),
            Y = K ? void 0 : a,
            J = H instanceof r("TintableIconSource") ? m.jsx(r("BaseImage_DEPRECATED.react"), babelHelpers.extends({
                alt: X
            }, (c || (c = r("stylex"))).props(_.image, j !== "black" && y[h(j)], U), {
                draggable: L,
                id: D,
                ref: Y,
                src: H.src,
                testid: void 0
            })) : H instanceof r("ImageIconSource") ? m.jsx(r("BaseImage_DEPRECATED.react"), {
                alt: X,
                className: (c || (c = r("stylex")))(_.image, H.resizeStrategy === "contain" && _.imageContain, H.resizeStrategy === "cover" && _.imageCover, U),
                draggable: i.draggable,
                id: D,
                ref: Y,
                src: H.src,
                style: {
                    height: H.height,
                    width: H.width
                },
                testid: void 0
            }) : H instanceof r("IconSource") ? m.jsx(r("BaseImage_DEPRECATED.react"), babelHelpers.extends({
                alt: X
            }, (c || (c = r("stylex"))).props(_.image, U), {
                draggable: i.draggable,
                height: H.size,
                id: D,
                ref: Y,
                src: H.src,
                width: H.size
            })) : H instanceof r("SVGIconSource") ? m.jsx(r("BaseImage_DEPRECATED.react"), babelHelpers.extends({
                alt: X
            }, (c || (c = r("stylex"))).props(_.image, j !== "black" && y[h(j)], U), {
                draggable: L,
                height: G,
                id: D,
                ref: Y,
                src: H.src,
                width: G
            })) : H instanceof o("SVGIcon").LegacySVGIcon ? m.jsx(H.component, {
                alt: X,
                color: j,
                "data-testid": void 0,
                id: D,
                size: G
            }) : H instanceof o("SVGIcon").SVGIcon ? m.jsx(r("CometSVGIcon.react"), {
                alt: X,
                color: j,
                component: H.component,
                "data-testid": void 0,
                id: D,
                size: G
            }) : H instanceof o("SVGIcon").EmojiIcon ? m.jsx(H.component, {
                emoji: H.codepoints,
                size: G === 112 ? 128 : G
            }) : m.jsx(r("CometSVGIcon.react"), {
                alt: X,
                color: j,
                component: H,
                "data-testid": void 0,
                id: D,
                size: (n = O != null ? O : H == null ? void 0 : H._size) != null ? n : G
            }),
            Z = $ ? m.jsx(r("BaseIsDecorativeContext").Provider, {
                value: !0,
                children: J
            }) : J;
        return K ? m.jsx(r("CometPressable.react"), babelHelpers.extends({}, V, {
            disabled: v,
            focusable: E,
            hideHoverOverlay: I,
            linkProps: P,
            onHoverIn: N,
            onHoverOut: M,
            onPress: w,
            onPressIn: A,
            onPressOut: F,
            overlayDisabled: R,
            overlayOffset: 8,
            overlayRadius: "50%",
            ref: a,
            testOnly_pressed: q,
            testid: void 0,
            xstyle: function(t) {
                var e = t.pressed;
                return [_.button, e && _.pressed]
            },
            children: Z
        })) : Z
    }
    g.displayName = g.name + " [from " + i.id + "]";

    function h(e) {
        switch (e) {
            case "positive":
                return "positive";
            case "negative":
                return "negative";
            case "disabled":
                return "disabled";
            case "highlight":
                return "accent";
            case "secondary":
                return "secondary";
            case "secondaryButtonIconOnMedia":
                return "secondaryButtonIconOnMedia";
            case "placeholder":
                return "placeholder";
            case "tertiary":
                return "placeholder";
            case "white":
                return "white";
            case "primary":
                return "primary";
            case "warning":
                return "warning";
            case "blueLink":
                return "blueLink";
            case "primaryAccent":
                return "primaryAccent";
            case "primaryDeemphasizedButtonIcon":
                return "primaryDeemphasizedButtonIcon";
            default:
                return "black"
        }
    }
    var y = {
        accent: {
            filter: "xi3auck",
            $$css: !0
        },
        black: {
            filter: "xfdhc5e",
            $$css: !0
        },
        blueLink: {
            filter: "x1vv9jnp",
            $$css: !0
        },
        disabled: {
            filter: "xmgbrsx",
            $$css: !0
        },
        negative: {
            filter: "x1d2xfc3",
            $$css: !0
        },
        placeholder: {
            filter: "xuo83w3",
            $$css: !0
        },
        positive: {
            filter: "x1hq76kk",
            $$css: !0
        },
        primary: {
            filter: "xep6ejk",
            $$css: !0
        },
        primaryAccent: {
            filter: "xq8hly8",
            $$css: !0
        },
        primaryDeemphasizedButtonIcon: {
            filter: "xqhahu9",
            $$css: !0
        },
        secondary: {
            filter: "x1d69dk1",
            $$css: !0
        },
        secondaryButtonIconOnMedia: {
            filter: "xfrwr0o",
            $$css: !0
        },
        warning: {
            filter: "xgzi2j0",
            $$css: !0
        },
        white: {
            filter: "xaj1gnb",
            $$css: !0
        }
    };
    l.default = g
}), 98)
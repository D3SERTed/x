__d("THButton.react", ["CometPressable.react", "Locale", "THSpinner.react", "normalizeCometRouterUrl", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            disabled: {
                color: "xhgddhk",
                cursor: "x1h6gzvc",
                ":active_transform": "x1pdlv7q",
                $$css: !0
            },
            large: {
                height: "xdd8jsf",
                $$css: !0
            },
            loading: {
                color: "x19co3pv",
                $$css: !0
            },
            primary: {
                backgroundColor: "x111bo7f",
                borderTopColor: "x1vmvj1k",
                borderInlineEndColor: "x1yvpm8f",
                borderBottomColor: "x3tjt7u",
                borderInlineStartColor: "x147ezun",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                color: "xteu7em",
                $$css: !0
            },
            root: {
                alignItems: "x6s0dn4",
                borderStartStartRadius: "x16qb05n",
                borderStartEndRadius: "xi7iut8",
                borderEndEndRadius: "x1dm3dyd",
                borderEndStartRadius: "x1pv694p",
                boxSizing: "x9f619",
                display: "x3nfvp2",
                fontWeight: "x1s688f",
                height: "x90ne7k",
                justifyContent: "xl56j7k",
                maxWidth: "x193iq5w",
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                transitionDuration: "x1g2r6go x12w9bfk",
                transitionProperty: "x11xpdln",
                transitionTimingFunction: "xz4gly6",
                userSelect: "x87ps6o",
                whiteSpace: "xuxw1ft",
                ":active_transform": "x19kf12q",
                $$css: !0
            },
            secondary: {
                borderTopColor: "xz6dhga",
                borderInlineEndColor: "x79t38",
                borderBottomColor: "x1qv9dbp",
                borderInlineStartColor: "x121z25r",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                color: "xw2npq5",
                $$css: !0
            },
            simpleText: {
                color: "xw2npq5",
                fontSize: "x1lkfr7t",
                fontWeight: "xo1l8bm",
                paddingTop: "x1mznueg",
                paddingInlineEnd: "x1isbhzs",
                paddingBottom: "xw3kv2p",
                paddingInlineStart: "xwmlgs2",
                $$css: !0
            },
            small: {
                fontSize: "xmd891q",
                height: "xmix8c7",
                $$css: !0
            },
            tertiary: {
                backgroundColor: "xcw5jcc",
                borderTopColor: "xz6dhga",
                borderInlineEndColor: "x79t38",
                borderBottomColor: "x1qv9dbp",
                borderInlineStartColor: "x121z25r",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                color: "xw2npq5",
                $$css: !0
            },
            tertiaryBordered: {
                borderTopColor: "xz6dhga",
                borderInlineEndColor: "x79t38",
                borderBottomColor: "x1qv9dbp",
                borderInlineStartColor: "x121z25r",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                color: "x1r0l4h4",
                $$css: !0
            },
            tertiaryText: {
                color: "x1r0l4h4",
                $$css: !0
            },
            tombstone: {
                color: "x1r0l4h4",
                paddingInlineEnd: "xyri2b",
                ":active_opacity": "x1citr7e",
                ":active_transform": "x1pdlv7q",
                $$css: !0
            },
            whiteText: {
                color: "x14ctfv",
                $$css: !0
            }
        };

    function c(e) {
        var t = e["aria-current"],
            n = e["aria-pressed"],
            a = e.disableLinkShimForFollowLinkButton_DO_NOT_USE_OR_SEE_YOU_AT_THE_PRIVACY_SEV,
            i = e.href,
            l = e.icon,
            c = e.isDisabled,
            d = c === void 0 ? !1 : c,
            m = e.isDownload,
            p = m === void 0 ? !1 : m,
            _ = e.isLabelHidden,
            f = _ === void 0 ? !1 : _,
            g = e.isLoading,
            h = g === void 0 ? !1 : g,
            y = e.label,
            C = e.onClick,
            b = e.onHoverIn,
            v = e.onHoverOut,
            S = e.onPressIn,
            R = e.prefetchQueriesOnHover,
            L = e.replace,
            E = e.size,
            k = E === void 0 ? "medium" : E,
            I = e.target,
            T = e.testid,
            D = e.textAlign,
            x = D === void 0 ? "center" : D,
            $ = e.traceParams,
            P = $ === void 0 ? void 0 : $,
            N = e.variant,
            M = e.xstyle,
            w = d || h,
            A = x === "center" || o("Locale").isRTL();
        return s.jsxs(r("CometPressable.react"), {
            "aria-current": t,
            "aria-label": f ? y : void 0,
            "aria-pressed": n,
            cursorDisabled: w,
            disabled: w,
            linkProps: i == null ? void 0 : {
                disableLinkShimForFollowLinkButton_DO_NOT_USE_OR_SEE_YOU_AT_THE_PRIVACY_SEV: a,
                download: p,
                prefetchQueriesOnHover: R,
                replace: L,
                target: I,
                traceParams: P,
                url: r("normalizeCometRouterUrl")(i)
            },
            onHoverIn: b,
            onHoverOut: v,
            onPress: C,
            onPressIn: S,
            overlayDisabled: !0,
            testid: void 0,
            xstyle: [u.root, k === "large" && u.large, k === "small" && u.small, N === "primary" && u.primary, N === "secondary" && u.secondary, N === "tertiary" && u.tertiary, N === "tertiary_text" && u.tertiaryText, N === "tertiary_bordered" && u.tertiaryBordered, N === "tombstone" && u.tombstone, N === "simple_text" && u.simpleText, N === "always_white" && [u.simpleText, u.whiteText], M, w && u.disabled, h && u.loading],
            children: [l != null && A && !(f && h) && l, f === !0 ? null : s.jsx("div", babelHelpers.extends({}, {
                0: {
                    className: "x6ikm8r x10wlt62 xlyipyv"
                },
                1: {
                    className: "x6ikm8r x10wlt62 xlyipyv x1iyjqo2"
                }
            } [(x === "start") << 0], {
                children: y
            })), l != null && !A && !(f && h) && l, h && s.jsx("div", {
                className: "xausltr x10l6tqk xim6ej3",
                children: s.jsx(r("THSpinner.react"), {
                    size: "small"
                })
            })]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)
__d("MDSIcon.react", ["BaseTheme.react", "Box.react", "FDSIcon.react", "SVGIcon", "XPlatReactEnvironment", "getMDSIconColorCometFallback", "react", "useMDSIconColors"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "backgroundEnabled", "color"],
        s, u = s || (s = o("react")),
        c = s.useMemo,
        d = {
            iconBackground: {
                alignItems: "x6s0dn4",
                backgroundColor: "x1qhmfi1",
                borderStartStartRadius: "xd4w7er",
                borderStartEndRadius: "x1u1g78z",
                borderEndEndRadius: "x3n7fbn",
                borderEndStartRadius: "xljgxep",
                display: "x78zum5",
                justifyContent: "xl56j7k",
                paddingTop: "x1iorvi4",
                paddingInlineEnd: "x11lfxj5",
                paddingBottom: "xjkvuk6",
                paddingInlineStart: "x135b78x",
                $$css: !0
            },
            themeWrapper: {
                display: "xt0psk2",
                $$css: !0
            }
        },
        m = {
            dark: {
                "secondary-button-background": "rgba(255, 255, 255, 0.14)"
            },
            light: {
                "secondary-button-background": "rgba(0, 0, 0, 0.04)"
            },
            type: "VARIABLES"
        };

    function p(t) {
        var n = t.ref,
            a = t.backgroundEnabled,
            i = a === void 0 ? !1 : a,
            l = t.color,
            s = babelHelpers.objectWithoutPropertiesLoose(t, e),
            p = r("useMDSIconColors")(!0),
            _ = l != null && l !== "primary" ? p[l] : void 0,
            f = c(function() {
                return _ != null ? {
                    dark: {
                        "primary-icon": _
                    },
                    light: {
                        "primary-icon": _
                    },
                    type: "VARIABLES"
                } : void 0
            }, [_]),
            g = s.icon instanceof o("SVGIcon").SVGIcon,
            h = u.jsx(r("FDSIcon.react"), babelHelpers.extends({
                color: g ? "primary" : o("getMDSIconColorCometFallback").getMDSIconColorCometFallback(l),
                ref: n
            }, s));
        return f != null && (h = u.jsx(r("BaseTheme.react"), {
            config: f,
            xstyle: o("XPlatReactEnvironment").isWeb() ? d.themeWrapper : null,
            children: h
        })), i ? u.jsx(r("BaseTheme.react"), {
            config: m,
            children: u.jsx(r("Box.react"), {
                xstyle: d.iconBackground,
                children: h
            })
        }) : h
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)
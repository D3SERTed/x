__d("BaseTooltipMultilineContent.react", ["XPlatReactEnvironment", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = o("XPlatReactEnvironment").isWeb() ? {
            visuallyHidden: {
                clip: "xzpqnlu",
                clipPath: "x1hyvwdk",
                height: "xjm9jq1",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                position: "x10l6tqk",
                width: "x1i1rx1s",
                $$css: !0
            }
        } : {
            visuallyHidden: {
                color: "x19co3pv",
                height: "xqtp20y",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.children;
        return Array.isArray(t) ? s.jsx(s.Fragment, {
            children: t.map(function(e, n) {
                return s.jsxs(o("react-strict-dom").html.span, {
                    children: [e, n < t.length - 1 && s.jsxs(s.Fragment, {
                        children: [s.jsx(o("react-strict-dom").html.span, {
                            style: u.visuallyHidden,
                            children: ", "
                        }), s.jsx(o("react-strict-dom").html.br, {
                            "aria-hidden": !0
                        })]
                    })]
                }, n)
            })
        }) : t
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)
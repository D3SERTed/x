__d("BaseTextWithIcon.react", ["BaseNonBreakingSpace.react", "BaseView.react", "XPlatReactEnvironment", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            icon: {
                alignSelf: "xpvyfi4",
                flex: "x98rzlu",
                $$css: !0
            },
            iconContainer: {
                flexDirection: "x1q0g3np",
                $$css: !0
            },
            iconContainerWeb: {
                display: "xt0psk2",
                whiteSpace: "xuxw1ft",
                $$css: !0
            },
            iconWeb: {
                alignItems: "x6s0dn4",
                display: "x3nfvp2",
                verticalAlign: "xxymvpz",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.children,
            n = e.iconAfter,
            a = e.iconBefore,
            i = e.iconOverrideVerticalStyle,
            l = i === void 0 ? null : i,
            c = e.observeDirectionality,
            d = c === void 0 ? !1 : c,
            m = e.spacing,
            p = m === void 0 ? .5 : m,
            _ = o("XPlatReactEnvironment").isWeb() ? u.iconWeb : u.icon,
            f = o("XPlatReactEnvironment").isWeb() ? u.iconContainerWeb : u.iconContainer,
            g = s.jsxs(s.Fragment, {
                children: [a != null && s.jsxs(r("BaseView.react"), {
                    xstyle: f,
                    children: [s.jsx(r("BaseView.react"), {
                        xstyle: [_, l],
                        children: a
                    }), s.jsx(r("BaseNonBreakingSpace.react"), {
                        size: p
                    })]
                }), t, n != null && s.jsxs(r("BaseView.react"), {
                    xstyle: f,
                    children: [s.jsx(r("BaseNonBreakingSpace.react"), {
                        size: p
                    }), s.jsx(r("BaseView.react"), {
                        xstyle: [_, l],
                        children: n
                    })]
                })]
            });
        return d ? s.jsx(o("react-strict-dom").html.span, {
            dir: "auto",
            children: g
        }) : g
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)
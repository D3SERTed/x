__d("THTextLink.react", ["THLink.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            bold: {
                fontWeight: "x1xlr1w8",
                $$css: !0
            },
            heavy: {
                fontWeight: "xuv8nkb",
                $$css: !0
            },
            normal: {
                fontWeight: "xo1l8bm",
                $$css: !0
            },
            semibold: {
                fontWeight: "x1s688f",
                $$css: !0
            }
        },
        c = {
            primary: {
                color: "xw2npq5",
                ":active_color": "xy3z9c9",
                ":active_opacity": "x1citr7e",
                ":visited_color": "x11smg1a",
                $$css: !0
            },
            root: {
                color: "xzlwxrv",
                ":active_color": "xklvfq0",
                ":active_opacity": "x1citr7e",
                ":hover_textDecoration": "x1lku1pv",
                ":visited_color": "x1w4el19",
                $$css: !0
            },
            secondary: {
                color: "xhgddhk",
                ":active_color": "xj2mjn9",
                ":active_opacity": "x1citr7e",
                ":visited_color": "x1rq5sj",
                $$css: !0
            },
            underline: {
                textDecoration: "x1bvjpef",
                $$css: !0
            },
            underlineOnHover: {
                ":hover_textDecoration": "xt0b8zv",
                $$css: !0
            }
        };

    function d(e) {
        var t = e.ref,
            n = e["aria-label"],
            o = e.children,
            a = e.color,
            i = e.disableLinkShimForFollowLinkButton_DO_NOT_USE_OR_SEE_YOU_AT_THE_PRIVACY_SEV,
            l = e.focusable,
            d = e.href,
            m = e.onClick,
            p = e.onHoverEnd,
            _ = e.onHoverStart,
            f = e.onPressStart,
            g = e.passthroughProps,
            h = e.preventLocalNavigation,
            y = e.target,
            C = e.testid,
            b = e.textDecoration,
            v = e.underlineOnHover,
            S = e.weight,
            R = e.xstyle;
        return s.jsx(r("THLink.react"), {
            "aria-label": n,
            disableLinkShimForFollowLinkButton_DO_NOT_USE_OR_SEE_YOU_AT_THE_PRIVACY_SEV: i,
            focusable: l,
            href: d,
            onClick: m,
            onHoverEnd: p,
            onHoverStart: _,
            onPressStart: f,
            passthroughProps: g,
            preventLocalNavigation: h,
            ref: t,
            target: y,
            testid: void 0,
            xstyle: [c.root, a === "primary" && c.primary, a === "secondary" && c.secondary, v === !0 && c.underlineOnHover, b === "underline" && c.underline, S != null && u[S], R],
            children: o
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)
__d("THHighlightedIconButton.react", ["BaseButton.react", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            button: {
                alignItems: "x6s0dn4",
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                display: "x78zum5",
                height: "xn3w4p2",
                justifyContent: "xl56j7k",
                transitionDuration: "x13dflua",
                transitionProperty: "x11xpdln",
                width: "x187nhsf",
                ":active_transform": "xk4oym4",
                ":hover_transform": "xus2keu",
                $$css: !0
            },
            circle: {
                alignItems: "x6s0dn4",
                backgroundColor: "x1d90nhi",
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                display: "x78zum5",
                height: "xn3w4p2",
                justifyContent: "xl56j7k",
                width: "x187nhsf",
                $$css: !0
            },
            circleSecondary: {
                backgroundColor: "x1ohetei",
                $$css: !0
            },
            circleSmall: {
                height: "x1fgtraw",
                width: "xgd8bvy",
                $$css: !0
            },
            disabled: {
                opacity: "xti2d7y",
                ":active_transform": "x1pdlv7q",
                ":hover_transform": "x1t7rm6y",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.children,
            n = e.disabled,
            a = n === void 0 ? !1 : n,
            i = e.innerRef,
            l = e.onClick,
            c = e.size,
            d = e.useSecondaryBackground,
            m = d === void 0 ? !1 : d;
        return s.jsx(r("BaseButton.react"), {
            disabled: a,
            onClick: l,
            ref: i,
            xstyle: [u.button, a && u.disabled],
            children: s.jsx(o("react-strict-dom").html.span, {
                style: [u.circle, c === "small" && u.circleSmall, m && u.circleSecondary],
                children: t
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)
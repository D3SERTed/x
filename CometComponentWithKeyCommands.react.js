__d("CometComponentWithKeyCommands.react", ["CometKeyCommandWrapper.react", "react", "useKeyCommands"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "commandConfigs", "elementType", "xstyle"],
        s, u = s || (s = o("react")),
        c = {
            displayInherit: {
                display: "x1jfb8zj",
                $$css: !0
            },
            inherit: {
                alignContent: "x4k7w5x",
                alignItems: "x1h91t0o",
                flexDirection: "x1beo9mf",
                flexGrow: "xaigb6o",
                flexShrink: "x12ejxvf",
                height: "x3igimt",
                justifyContent: "xarpa2k",
                maxHeight: "xedcshv",
                maxWidth: "x1lytzrv",
                minHeight: "x1t2pt76",
                minWidth: "x7ja8zs",
                position: "x1n2onr6",
                width: "x1qrby5j",
                $$css: !0
            }
        };

    function d(e) {
        var t = e.commandConfigs;
        return r("useKeyCommands")(t), null
    }
    d.displayName = d.name + " [from " + i.id + "]";

    function m(t) {
        var n = t.children,
            o = t.commandConfigs,
            a = t.elementType,
            i = t.xstyle,
            l = babelHelpers.objectWithoutPropertiesLoose(t, e),
            s = a === "span" ? c.inherit : [c.inherit, c.displayInherit];
        return u.jsxs(r("CometKeyCommandWrapper.react"), babelHelpers.extends({
            elementType: a,
            xstyle: i != null ? i : s
        }, l, {
            children: [u.jsx(d, {
                commandConfigs: o
            }), n]
        }))
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)
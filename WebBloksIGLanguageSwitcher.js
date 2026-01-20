__d("WebBloksIGLanguageSwitcher", ["PolarisIGCorePressable.react", "PolarisLanguageSwitcher.react", "WebBloksComponentContext", "react", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            languageSwitcher: {
                fontWeight: null,
                pointerEvents: "x67bb7w",
                width: "xh8yej3",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.node;
        r("vulture")("9OQ3HcjZNUfBlfvtBaMd6LdW7PA=");
        var n = o("WebBloksComponentContext").useWebBloksContext(),
            a = t.getValues(),
            i = a.children;
        return s.jsx(r("PolarisIGCorePressable.react"), {
            "data-bloks-name": t.styleId,
            onPress: function(t) {
                t.stopPropagation()
            },
            children: s.jsx(r("PolarisLanguageSwitcher.react"), {
                useCurrentLanguageLabel: !1,
                useQueryParam: !0,
                xstyle: u.languageSwitcher,
                children: n.renderChildren(i)
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)
__d("HeroInteractionIgnoreWithDiv.react", ["CometHeroInteractionContextPassthrough.react", "CometVisualCompletionAttributes", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react"));

    function c(t) {
        var n = t.children,
            o = t.hidden,
            a = t.ignoreHero,
            i = t.ref,
            l = t.xstyle;
        return u.jsx("div", babelHelpers.extends({
            hidden: o,
            ref: i
        }, r("CometVisualCompletionAttributes").IGNORE, {
            className: (e || (e = r("stylex")))(l),
            children: u.jsx(r("CometHeroInteractionContextPassthrough.react"), {
                clear: a != null ? a : !0,
                children: n
            })
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)
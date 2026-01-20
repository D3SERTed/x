__d("HeroComponent.react", ["HeroInteractionContext", "HeroInteractionIDContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useLayoutEffect;

    function m(e) {
        var t = e.description,
            n = c(o("HeroInteractionContext").Context),
            a = c(r("HeroInteractionIDContext"));
        return d(function() {
            a != null && n.logHeroRender(a, t, n.pageletStack)
        }, [t, n, a]), null
    }
    m.displayName = m.name + " [from " + i.id + "]", m.displayName = "HeroComponent";
    var p = s.memo(m);
    l.default = p
}), 98)
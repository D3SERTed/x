__d("HeroFallbackTracker.react", ["HeroInteractionContext", "HeroInteractionIDContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useLayoutEffect;

    function d(e) {
        var t = e.uuid,
            n = u(o("HeroInteractionContext").Context),
            a = u(r("HeroInteractionIDContext"));
        return c(function() {
            if (a != null) return n.registerPlaceholder(a, t, n.pageletStack),
                function() {
                    n.removePlaceholder(a, t)
                }
        }, [n, a, t]), null
    }
    d.displayName = "HeroFallbackTracker", l.default = d
}), 98)
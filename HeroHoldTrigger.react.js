__d("HeroHoldTrigger.react", ["HeroInteractionContext", "HeroInteractionIDContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useLayoutEffect;

    function d(e) {
        var t = e.description,
            n = e.hold,
            a = u(o("HeroInteractionContext").Context),
            i = u(r("HeroInteractionIDContext"));
        return c(function() {
            if (n && i != null) {
                var e = a.hold(i, a.pageletStack, t);
                return function() {
                    a.unhold(i, e)
                }
            }
        }, [t, a, i, n]), null
    }
    d.displayName = "HeroHoldTrigger", l.default = d
}), 98)
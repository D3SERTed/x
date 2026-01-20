__d("useHeroBootloadedComponent", ["CometHeroInteractionContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useEffect;

    function d(e) {
        var t = u(r("CometHeroInteractionContext").Context);
        c(function() {
            t.consumeBootload(e.getModuleId())
        }, [t, e])
    }
    l.default = d
}), 98)
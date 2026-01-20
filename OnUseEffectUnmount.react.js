__d("OnUseEffectUnmount.react", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect;

    function u(e) {
        var t = e.callback;
        s(function() {
            return t
        }, [t])
    }
    l.default = u
}), 98)
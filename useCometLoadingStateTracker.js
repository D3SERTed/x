__d("useCometLoadingStateTracker", ["CometVisualCompletionAttributes", "InteractionTracing", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef;

    function d() {
        var e = c(null);
        return u(function() {
            var t = e.current,
                n = [];
            return t != null && (n = m(t)),
                function() {
                    n.forEach(function(e) {
                        e()
                    })
                }
        }, []), [r("CometVisualCompletionAttributes").LOADING_STATE, e]
    }

    function m(e) {
        var t = [];
        return r("InteractionTracing").getPendingInteractions().forEach(function(n) {
            var r = n.getTrace();
            r && r.vcTracker && t.push(r.vcTracker.waitLoadingState(e))
        }), t
    }
    l.default = d
}), 98)
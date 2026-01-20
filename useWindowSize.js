__d("useWindowSize", ["ExecutionEnvironment", "react", "throttle", "useSubscriptionValue"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (s || (s = o("react"))).useCallback;

    function c() {
        return (e || (e = r("ExecutionEnvironment"))).canUseDOM ? {
            innerHeight: window.innerHeight,
            innerWidth: window.innerWidth,
            outerHeight: window.outerHeight,
            outerWidth: window.outerWidth
        } : {
            innerHeight: 0,
            innerWidth: 0,
            outerHeight: 0,
            outerWidth: 0
        }
    }

    function d(e) {
        e === void 0 && (e = 500);
        var t = u(function(t) {
            var n = r("throttle")(t, e);
            return window.addEventListener("resize", n),
                function() {
                    window.removeEventListener("resize", n)
                }
        }, [e]);
        return r("useSubscriptionValue")({
            getCurrentValue: c,
            subscribe: t
        })
    }
    l.default = d
}), 98)
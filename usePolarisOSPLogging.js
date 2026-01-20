__d("usePolarisOSPLogging", ["InstagramWebOspEventFalcoEvent", "InstagramWebPushInfo", "PolarisIsLoggedIn", "justknobx", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef;

    function d() {
        var e = o("react-compiler-runtime").c(1),
            t = c(!1),
            n;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = function() {
            !t.current && r("justknobx")._("82") && o("PolarisIsLoggedIn").isLoggedIn() && (t.current = !0, r("InstagramWebOspEventFalcoEvent").log(m))
        }, e[0] = n) : n = e[0], u(n, void 0)
    }

    function m() {
        return {
            frontend_env: r("InstagramWebPushInfo").frontend_env,
            rollout_hash: r("InstagramWebPushInfo").rollout_hash
        }
    }
    l.default = d
}), 98)
__d("PolarisAutoplayContextProvider.react", ["immutable-4.0.0-rc.9", "polarisAutoplayReducer", "react", "react-compiler-runtime", "usePolarisAutoplayDispatch", "usePolarisAutoplayState"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useRef,
        m = u.useState;

    function p(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.children,
            r;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = new(o("immutable-4.0.0-rc.9")).Set, t[0] = r) : r = t[0];
        var a;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (a = {
            currentlyPlaying: null,
            forcePausedVideos: r,
            forcePlayUsed: !1,
            visibleVideos: new(o("immutable-4.0.0-rc.9")).Map
        }, t[1] = a) : a = t[1];
        var i = d(a),
            l;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = {
            currentlyPlaying: null,
            forcePlayUsed: !1
        }, t[2] = l) : l = t[2];
        var u = m(l),
            c = u[0],
            p = u[1],
            _;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (_ = function(t) {
            var e = i.current,
                n = o("polarisAutoplayReducer").autoplayReducer(e, t);
            i.current = n, (e.currentlyPlaying !== n.currentlyPlaying || e.forcePlayUsed !== n.forcePlayUsed) && p({
                currentlyPlaying: n.currentlyPlaying,
                forcePlayUsed: n.forcePlayUsed
            })
        }, t[3] = _) : _ = t[3];
        var f = _,
            g;
        return t[4] !== n || t[5] !== c ? (g = s.jsx(o("usePolarisAutoplayDispatch").AutoplayDispatchContext.Provider, {
            value: f,
            children: s.jsx(o("usePolarisAutoplayState").AutoplayStateContext.Provider, {
                value: c,
                children: n
            })
        }), t[4] = n, t[5] = c, t[6] = g) : g = t[6], g
    }
    l.default = p
}), 98)
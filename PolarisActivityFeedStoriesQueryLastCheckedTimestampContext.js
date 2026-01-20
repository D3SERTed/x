__d("PolarisActivityFeedStoriesQueryLastCheckedTimestampContext", ["react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.createContext,
        c = s.useMemo,
        d = s.useState,
        m = u(null);

    function p() {
        var e = o("react-compiler-runtime").c(2),
            t = d(null),
            n = t[0],
            r = t[1],
            a;
        return e[0] !== n ? (a = {
            lastCheckedTimestamp: n,
            setLastCheckedTimestamp: r
        }, e[0] = n, e[1] = a) : a = e[1], a
    }
    l.PolarisActivityFeedStoriesQueryLastCheckedTimestampContext = m, l.usePolarisActivityFeedStoriesQueryLastCheckedTimestampContext = p
}), 98)
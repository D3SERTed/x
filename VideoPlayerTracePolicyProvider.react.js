__d("VideoPlayerTracePolicyProvider.react", ["VideoPlayerTracePolicyContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useState;

    function m(e) {
        var t = e.children,
            n = e.initialTracePolicy,
            r = e.routeTracePolicy,
            a = d(n),
            i = a[0],
            l = a[1],
            u = d(r),
            m = u[0],
            p = u[1];
        return c(function() {
            i !== n && l(n), m !== r && p(r)
        }, [n, r, i, m]), s.jsx(o("VideoPlayerTracePolicyContext").VideoPlayerTracePolicyContext.Provider, {
            value: {
                initialTracePolicy: i,
                routeTracePolicy: m
            },
            children: t
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)
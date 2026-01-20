__d("E2EEMessagingLinkContext.react", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.createContext,
        d = u.useContext,
        m = u.useMemo,
        p = c({
            inThread: !1,
            isSecure: !1
        });

    function _(e) {
        var t = e.children,
            n = e.inThread,
            r = e.isSecure,
            o = m(function() {
                return {
                    inThread: n,
                    isSecure: r
                }
            }, [n, r]);
        return s.jsx(p.Provider, {
            value: o,
            children: t
        })
    }
    _.displayName = _.name + " [from " + i.id + "]";

    function f() {
        return d(p)
    }
    l.E2EEMessagingLinkContext = p, l.E2EEMessagingLinkProvider = _, l.useE2EEMessagingLink = f
}), 98)
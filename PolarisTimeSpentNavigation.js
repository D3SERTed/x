__d("PolarisTimeSpentNavigation", ["SubscriptionList"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "load",
        s = "unload",
        u = "transition",
        c = null,
        d = null,
        m = new(r("SubscriptionList"));

    function p(e, t) {
        m.getCallbacks().forEach(function(n) {
            return n({
                cause: e,
                dest: d,
                extraData: t,
                source: c
            })
        })
    }

    function _(e, t) {
        c = d, d = {
            extraData: t || {},
            page: e
        }, p()
    }

    function f() {
        return d
    }

    function g() {
        return c
    }

    function h(e) {
        return m.add(e)
    }
    l.PAGE_LOAD = e, l.PAGE_UNLOAD = s, l.TRANSITION = u, l.setPage = _, l.getPageInfo = f, l.getSourcePageInfo = g, l.subscribe = h
}), 98)
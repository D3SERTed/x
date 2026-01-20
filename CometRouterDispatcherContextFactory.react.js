__d("CometRouterDispatcherContextFactory.react", ["CometRouterDispatcherContext", "react", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useContext,
        m = c.useInsertionEffect,
        p = c.useMemo;

    function _(e) {
        var t = e.actorID,
            n = e.children,
            o = e.from,
            a = e.parentDispatcher,
            i = e.tracePolicy,
            l = e.url,
            s = p(function() {
                var e = {
                    actorID: t,
                    from: o,
                    tracePolicy: i,
                    url: l
                };
                return a.withContext(e)
            }, [t, a, o, i, l]),
            c = r("useStable")(function() {
                return a.withContext({
                    actorID: t,
                    from: o,
                    tracePolicy: i,
                    url: l
                })
            });
        return m(function() {
            c.setRouterDispatcher(s.getRouterDispatcher())
        }, [s]), u.jsx(r("CometRouterDispatcherContext").Provider, {
            value: c,
            children: n
        })
    }
    _.displayName = _.name + " [from " + i.id + "]";

    function f(t) {
        var n = t.children,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e),
            a = d(r("CometRouterDispatcherContext"));
        return a == null ? n : u.jsx(_, babelHelpers.extends({
            parentDispatcher: a
        }, o, {
            children: n
        }))
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)
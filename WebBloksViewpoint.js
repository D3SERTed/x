__d("WebBloksViewpoint", ["WebBloksViewpointContext", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useContext,
        d = s.useEffect,
        m = s.useRef,
        p = function(t) {
            this.element = null, this.percentVisible = null, this.state = null, Object.assign(this, t)
        };

    function _(e) {
        var t = e.action,
            n = e.id,
            r = e.suppressWarnings,
            o = f(n),
            a = f(n);
        d(function() {
            var e = o !== n
        }, void 0)
    }

    function f(e) {
        var t = m(null);
        return d(function() {
            t.current = e
        }, void 0), t.current
    }

    function g(e) {
        var t = c(r("WebBloksViewpointContext")),
            n = e.action,
            o = e.id,
            a = e.untrackAfterFirstAppear,
            i = m(null);
        _(e);
        var l = u(function(e) {
            n(e);
            var r = i.current;
            r && e.state === "entered" && a === !0 && (t == null || t.untrackElement(r))
        }, [n, a, t]);
        return d(function() {
            var e = i.current;
            e && t && t.track(e, l, o)
        }, [l, o, t]), i
    }
    l.ViewpointSnapshot = p, l.useViewpoint = g
}), 98)
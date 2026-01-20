__d("useWebBloksViewTransformsExtensionWrapperVisibilityState", ["react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useMemo,
        m = u.useState;

    function p(e) {
        var t = e.alpha,
            n = e.scaleX,
            r = e.scaleY,
            o = m(null),
            a = o[0],
            i = o[1],
            l = m(null),
            s = l[0],
            u = l[1],
            p = m(null),
            _ = p[0],
            f = p[1];
        c(function() {
            var e = Math.round(((t != null ? t : 1) + Number.EPSILON) * 100) / 100;
            e === 0 && (a === "entered" || a === null) ? i("exited") : e > 0 && (a === "exited" || a === null) && i("entered"), f("opacity")
        }, [t, a]), c(function() {
            var e = Math.round(((n != null ? n : 1) + Number.EPSILON) * 100) / 100,
                t = Math.round(((r != null ? r : 1) + Number.EPSILON) * 100) / 100;
            e === 0 && t === 0 && (s === "entered" || s === null) ? u("exited") : e > 0 && t > 0 && (s === "exited" || s === null) && u("entered"), f("scale")
        }, [n, r, s]);
        var g = d(function() {
            if (_ === "opacity") return a;
            if (_ === "scale") return s
        }, [_, a, s]);
        return g
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)
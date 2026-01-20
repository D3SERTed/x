__d("FocusAppWrapper.react", ["ActiveFocusRegionUtilsContext", "FocusRegion.react", "react", "useUnsafeRef_DEPRECATED"], (function(t, n, r, o, a, i, l) {
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useRef;

    function p(t) {
        var n = t.children,
            a = m(null),
            i = d(function() {
                return a.current
            }, [a]),
            l = d(function(e) {
                a.current = e
            }, [a]),
            s = (e || (e = r("useUnsafeRef_DEPRECATED")))({
                getActiveFocusRegion: i,
                setActiveFocusRegion: l
            });
        return u.jsx(r("ActiveFocusRegionUtilsContext").Provider, {
            value: s.current,
            children: u.jsx(o("FocusRegion.react").FocusRegion, {
                children: n
            })
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)
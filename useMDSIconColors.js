__d("useMDSIconColors", ["getMDSIconColorCometFallback", "react", "useCometIconColors"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useMemo,
        u = {
            "mds-accent": "var(--icon-accent-color)",
            "mds-destructive": "var(--icon-destructive-color)",
            "mds-inactive": "var(--icon-inactive-color)",
            "mds-nux": "var(--icon-nux-color)",
            "mds-selected": "var(--icon-selected-color)",
            primary: "var(--icon-primary-color)",
            secondary: "var(--icon-secondary-color)",
            tertiary: "var(--icon-tertiary-color)",
            white: "var(--icon-white-color)"
        };

    function c(e) {
        var t = r("useCometIconColors")();
        return s(function() {
            var n = {};
            for (var r of Object.entries(t)) {
                var a = r[0],
                    i = r[1];
                n[a] = i
            }
            for (var l of Object.entries(u)) {
                var s = l[0],
                    c = l[1];
                n[s] = c
            }
            if (!e)
                for (var d of Object.entries(o("getMDSIconColorCometFallback").MDSFallbackTypes)) {
                    var m = d[0],
                        p = d[1];
                    n[m] = t[p]
                }
            return n
        }, [t, e])
    }
    l.default = c
}), 98)
__d("useCDSDialogFooterActionsProps", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["purpose", "testid"],
        s = ["purpose", "testid"],
        u, c = (u || (u = o("react"))).useMemo;

    function d(t) {
        var n = t.primary,
            r = t.secondary,
            o = c(function() {
                if (n == null) return null;
                var t = n.purpose,
                    r = n.testid,
                    o = babelHelpers.objectWithoutPropertiesLoose(n, e);
                return babelHelpers.extends({
                    testid: r
                }, o)
            }, [n]),
            a = c(function() {
                if (r == null) return null;
                var e = r.purpose,
                    t = r.testid,
                    n = babelHelpers.objectWithoutPropertiesLoose(r, s);
                return babelHelpers.extends({
                    testid: t
                }, n)
            }, [r]);
        return {
            primary: o,
            secondary: a
        }
    }
    l.default = d
}), 98)
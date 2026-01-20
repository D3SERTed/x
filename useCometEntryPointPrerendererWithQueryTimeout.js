__d("useCometEntryPointPrerendererWithQueryTimeout", ["FBLogger", "react", "useCometEntryPointPrerendererWithQueryTimeoutPrivate"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e, t, n, o) {
        var a = r("useCometEntryPointPrerendererWithQueryTimeoutPrivate")(e, t, n, o),
            i = a[0],
            l = a[1],
            u = l.onHighIntent,
            c = l.onHoverIn,
            d = l.onHoverOut,
            m = l.onPressIn,
            p = s(function(e, t) {
                var n = i();
                if (n == null) {
                    r("FBLogger")("comet_ui").blameToPreviousFrame().mustfix("Unable to present comet page EntryPoint component, preloadParams not set");
                    return
                }
                var o = function() {
                    t && t.apply(void 0, arguments);
                    var e = n == null ? void 0 : n.dispose;
                    e && e()
                };
                e(n, o)
            }, [i]);
        return [p, c, d, m, u]
    }
    l.default = u
}), 98)
__d("useCometErrorHandler", ["react", "useCometReportErrorToHeroTracing"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e) {
        var t = r("useCometReportErrorToHeroTracing")();
        return s(function(n, r) {
            t(n), e == null || e(n, r)
        }, [e, t])
    }
    l.default = u
}), 98)
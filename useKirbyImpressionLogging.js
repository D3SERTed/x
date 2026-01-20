__d("useKirbyImpressionLogging", ["KirbyClientLogger", "react", "useSinglePartialViewImpression"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e) {
        var t = o("KirbyClientLogger").useLogger(),
            n = s(function() {
                t(e)
            }, [t, e]);
        return r("useSinglePartialViewImpression")({
            onImpressionStart: n
        })
    }
    l.default = u
}), 98)
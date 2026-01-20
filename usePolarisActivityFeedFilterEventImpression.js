__d("usePolarisActivityFeedFilterEventImpression", ["PolarisActivityFeedLogging.react", "react-compiler-runtime", "useSinglePartialViewImpression"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = o("react-compiler-runtime").c(3),
            a;
        return n[0] !== t || n[1] !== e ? (a = {
            onImpressionStart: function() {
                o("PolarisActivityFeedLogging.react").logActivityFeedFilterEvent(e, null, t)
            }
        }, n[0] = t, n[1] = e, n[2] = a) : a = n[2], r("useSinglePartialViewImpression")(a)
    }
    l.default = e
}), 98)
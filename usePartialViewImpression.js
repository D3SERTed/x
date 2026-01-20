__d("usePartialViewImpression", ["useVisibilityObserver"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.onImpressionEnd,
            n = e.onImpressionStart;
        return r("useVisibilityObserver")({
            onHidden: t,
            onVisible: n,
            options: {
                hiddenWhenCSSStyleHidden: !0,
                hiddenWhenZeroArea: !0
            }
        })
    }
    l.default = e
}), 98)
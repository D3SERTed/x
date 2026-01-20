__d("MPNExplicitUserInteractions", [], function(i, t, n, r, o, a) {
    "use strict";
    var e = 36e5;

    function i(t) {
        return t == null ? !1 : Date.now() <= t + e
    }
    a.hasUserInteraction = i
}, 66)
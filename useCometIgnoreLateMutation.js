__d("useCometIgnoreLateMutation", ["react", "vc-tracker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e) {
        return s(function(t) {
            if (t && e) {
                var n = r("vc-tracker").getCurrentNavigationVCTrace();
                n != null && n.interactionType === "INITIAL_LOAD" && n.addLateMutationIgnoreElement(t)
            }
        }, [e])
    }
    l.default = u
}), 98)
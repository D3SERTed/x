__d("VideoAutoplayLocalScopeProvider.react", ["VideoPlayerAutoplayContexts", "react", "useUnsafeRef_DEPRECATED"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useMemo;

    function d(t) {
        var n = t.autoplayLocalRules,
            a = t.customAutoplaySelectionFunc,
            i = t.disableScrollBeforePlayWhenOffscreen,
            l = t.noPauseOnBlurOrFocus,
            s = o("VideoPlayerAutoplayContexts").makeAutoplayScopeID(),
            d = (e || (e = r("useUnsafeRef_DEPRECATED")))(s),
            m = c(function() {
                return {
                    autoplayLocalRules: n,
                    autoplayScopeID: d.current,
                    customAutoplaySelectionFunc: a,
                    disableScrollBeforePlayWhenOffscreen: i,
                    noPauseOnBlurOrFocus: l
                }
            }, [d, a, n, i, l]);
        return u.jsx(o("VideoPlayerAutoplayContexts").VideoAutoplayLocalScopeContext.Provider, {
            value: m,
            children: t.children
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)
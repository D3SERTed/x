__d("useSimpleImpression", ["HiddenSubtreePassiveContext", "react", "useAfterPaint", "useDynamicCallbackDANGEROUS"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useContext,
        d = s.useRef;

    function m(e) {
        var t = c(r("HiddenSubtreePassiveContext")),
            n = d(!0),
            o = r("useDynamicCallbackDANGEROUS")(e),
            a = u(function() {
                var e = function(r) {
                    var e = r.hiddenOrBackgrounded_FIXME;
                    e === !1 && n.current === !0 && o();
                    var a = t.getCurrentState();
                    n.current = a.hiddenOrBackgrounded_FIXME
                };
                e(t.getCurrentState());
                var r = t.subscribeToChanges(e);
                return function() {
                    return r.remove()
                }
            }, [t, o]);
        r("useAfterPaint")(a)
    }
    l.default = m
}), 98)
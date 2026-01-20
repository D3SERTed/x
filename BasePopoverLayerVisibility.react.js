__d("BasePopoverLayerVisibility.react", ["HiddenSubtreePassiveContext", "emptyFunction", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useEffect,
        m = u.useRef;

    function p(e) {
        var t = e.children,
            n = e.onLayerDetached,
            o = n === void 0 ? r("emptyFunction") : n,
            a = c(r("HiddenSubtreePassiveContext")),
            i = a.getCurrentState,
            l = a.subscribeToChanges,
            s = m(!i().hiddenOrBackgrounded);
        d(function() {
            var e = l(function(e) {
                var t = e.hiddenOrBackgrounded,
                    n = !t;
                s.current !== n && !n && o(), s.current = n
            });
            return function() {
                e.remove()
            }
        }, [o, l]);
        var u = m(o);
        d(function() {
            u.current = o
        }, [o]);
        var p = m(null);
        return d(function() {
            return p.current != null && (window.clearTimeout(p.current), p.current = null),
                function() {
                    var e = u.current;
                    p.current = window.setTimeout(e, 1)
                }
        }, []), t
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)
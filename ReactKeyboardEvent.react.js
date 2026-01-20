__d("ReactKeyboardEvent.react", ["ReactUseEvent.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect,
        u = {
            passive: !0
        };

    function c(e, t) {
        var n = t.disabled,
            o = n === void 0 ? !1 : n,
            a = t.onKeyDown,
            i = t.onKeyUp,
            l = r("ReactUseEvent.react")("keydown"),
            c = r("ReactUseEvent.react")("keyup", u);
        s(function() {
            var t = e.current;
            t !== null && (l.setListener(t, !o && a || null), c.setListener(t, !o && i || null))
        }, [o, a, l, c, e, i])
    }
    l.useKeyboard = c
}), 98)
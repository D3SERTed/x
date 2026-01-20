__d("PolarisBanzaiAdapterEventHelper", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t, n) {
        var r;
        return e.addEventListener ? e.addEventListener(t, r = function(r) {
            n.call(e, r) === !1 && (r.stopPropagation(), r.preventDefault())
        }, !1) : e.attachEvent && e.attachEvent("on" + t, r = function(r) {
            return n.call(e, r || window.event)
        }), r
    }

    function l(e, t, n) {
        e.removeEventListener ? e.removeEventListener(t, n, !1) : e.detachEvent && e.detachEvent("on" + t, n)
    }
    i.add = e, i.remove = l
}), 66)
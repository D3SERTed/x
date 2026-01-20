__d("FBEventsUtils", [], function(i, t, n, r, o, a) {
    "use strict";
    var e = !("addEventListener" in document);

    function i(t, n, r) {
        var o = e ? "on" + n : n;
        n = function n() {
            e ? t.detachEvent && t.detachEvent(o, n) : t.removeEventListener(o, n, !1), r()
        }, e ? t.attachEvent && t.attachEvent(o, n) : t.addEventListener(o, n, !1)
    }
    a.listenOnce = i
}, 66)
__d("sdk.Event", [], function(c, d, n, r, o, a) {
    "use strict";
    var e = "event.subscribe",
        t = "event.unsubscribe",
        i;

    function l() {
        return i || (i = {}), i
    }

    function s(n, r) {
        var o = l();
        o[n] ? o[n].indexOf(r) == -1 && o[n].push(r) : o[n] = [r], n != e && n != t && m(e, n, o[n])
    }

    function u(n, r) {
        var o = l()[n];
        o && o.forEach(function(e, t) {
            e === r && o.splice(t, 1)
        }), n != e && n != t && m(t, n, o)
    }

    function c(e, t) {
        var n = arguments;
        if (!t()) {
            var r = function r() {
                t.apply(t, n) && u(e, r)
            };
            s(e, r)
        }
    }

    function d(e) {
        delete l()[e]
    }

    function m(e) {
        for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
        var o = l()[e];
        o && o.forEach(function(e) {
            e && e.apply(this, n)
        })
    }
    a.SUBSCRIBE = e, a.UNSUBSCRIBE = t, a.subscribers = l, a.subscribe = s, a.unsubscribe = u, a.monitor = c, a.clear = d, a.fire = m
}, 66)
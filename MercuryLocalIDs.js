__d("MercuryLocalIDs", ["randomInt"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return "root:" + s(e)
    }

    function s(e) {
        var t = e != null ? e : Date.now(),
            n = r("randomInt")(0, 4294967295),
            o = ("0000000000000000000000" + n.toString(2)).slice(-22),
            a = t.toString(2) + o;
        return u(a.slice(-63))
    }

    function u(e) {
        for (var t = "", n = e; n != "0";) {
            for (var r = 0, o = "", a = 0; a < n.length; a++) r = 2 * r + parseInt(n[a], 10), r >= 10 ? (o += "1", r -= 10) : o += "0";
            t = r.toString() + t, n = o.slice(o.indexOf("1"))
        }
        return t
    }
    l.generateThreadID = e, l.generateOfflineThreadingID = s
}), 98)
__d("GlobalCallback", ["DOMWrapper", "dotAccess", "guid", "wrapFunction"], function(s, u, n, r, o, a, i) {
    var e, t;

    function l(o) {
        e = n("dotAccess")(r("DOMWrapper").getWindow(), o, !0), t = o
    }

    function s(r, o) {
        e || l("__globalCallbacks");
        var a = n("guid")();
        return e[a] = n("wrapFunction")(r, "entry", (r = o) != null ? r : "GlobalCallback"), t + "." + a
    }

    function u(n) {
        n = n.substring(t.length + 1), delete e[n]
    }
    i.setPrefix = l, i.create = s, i.remove = u
}, 98)
__d("getContextualParent", ["ge"], (function(t, n, r, o, a, i, l) {
    function e(e, t) {
        t === void 0 && (t = !1);
        var n = !1,
            o = e;
        do {
            if (o instanceof Element) {
                var a = o.getAttribute("data-ownerid");
                if (a) {
                    o = r("ge")(a), n = !0;
                    continue
                }
            }
            o = o.parentNode
        } while (t && o && !n);
        return o
    }
    l.default = e
}), 98)
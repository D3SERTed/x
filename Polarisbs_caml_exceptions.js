__d("Polarisbs_caml_exceptions", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = [0];

    function l(t) {
        return t[1] = e[0], e[0] += 1, t
    }

    function s() {
        return e[0] += 1, e[0]
    }

    function u(e) {
        var t = s(0),
            n = [e, t];
        return n.tag = 248, n
    }

    function c(e) {
        if (e === void 0) return !1;
        if (e.tag === 248) return !0;
        var t = e[0];
        return t !== void 0 ? t.tag === 248 : !1
    }
    i.caml_set_oo_id = l, i.get_id = s, i.create = u, i.isCamlExceptionOrOpenVariant = c
}), null)
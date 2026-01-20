__d("Polarisbs_js_null_undefined", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t) {
        return e == null ? e : t(e)
    }

    function l(e, t) {
        return e == null ? 0 : t(e)
    }

    function s(e) {
        if (e) return e[0]
    }
    var u = s;
    i.bind = e, i.iter = l, i.fromOption = s, i.from_opt = u
}), null)
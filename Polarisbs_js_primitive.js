__d("Polarisbs_js_primitive", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        return e === null ? !0 : e === void 0
    }

    function l(e) {
        return e == null ? 0 : [e]
    }

    function s(e) {
        return e === void 0 ? 0 : [e]
    }

    function u(e) {
        return e === null ? 0 : [e]
    }

    function c(e) {
        if (e) return e[0]
    }

    function d(e) {
        if (e) return e[0][1]
    }
    i.is_nil_undef = e, i.null_undefined_to_opt = l, i.undefined_to_opt = s, i.null_to_opt = u, i.option_get = c, i.option_get_unwrap = d
}), null)
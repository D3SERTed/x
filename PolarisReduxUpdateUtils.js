__d("PolarisReduxUpdateUtils", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t) {
        return function(r, o) {
            return r === void 0 && (r = t), o.type === e ? o.value : r
        }
    }

    function l(e) {
        return function(n) {
            return {
                type: e,
                value: n
            }
        }
    }
    i.createUpdateReducer = e, i.createUpdateActionCreator = l
}), 66)
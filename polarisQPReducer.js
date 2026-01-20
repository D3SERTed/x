__d("polarisQPReducer", ["PolarisQPConstants"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = Object.keys(o("PolarisQPConstants").SLOTS).reduce(function(e, t) {
            var n;
            return babelHelpers.extends({}, e, (n = {}, n[t] = {
                feedFilter: null,
                promotions: {},
                qpDismissed: !1
            }, n))
        }, {}),
        s = babelHelpers.extends({
            feedFilter: null,
            promotions: {},
            qpDismissed: !1
        }, e);

    function u(e, t) {
        var n;
        e === void 0 && (e = s);
        var r = t;
        switch (r.type) {
            case "FETCH_QP_REQUESTED":
                return e;
            case "FETCH_QP_SUCCEEDED": {
                var o;
                return babelHelpers.extends({}, e, (o = {}, o[r.slot] = babelHelpers.extends({}, e[r.slot], {
                    promotions: r.promotions,
                    qpDismissed: !1
                }), o.promotions = babelHelpers.extends({}, e.promotions, r.promotions), o.qpDismissed = !1, o))
            }
            case "FETCH_QP_FAILED":
                return e;
            case "SET_QP_DISMISSED":
                return babelHelpers.extends({}, e, (n = {}, n["" + r.slot] = babelHelpers.extends({}, e[r.slot], {
                    qpDismissed: !0
                }), n.qpDismissed = !0, n));
            default:
                return e
        }
    }
    l.INITIAL_STATE = s, l.qpReducer = u
}), 98)
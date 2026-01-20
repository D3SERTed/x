__d("polarisQPSelectors", ["PolarisQPConstants"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = o("PolarisQPConstants").SLOT_TO_SURFACES[t.slot];
        return n.reduce(function(n, r) {
            var o, a = e == null || (o = e.qp) == null || (o = o[t.slot]) == null ? void 0 : o.promotions,
                i = a ? a[r] : null;
            return i ? n.concat(i) : n
        }, [])
    }

    function s(e) {
        return o("PolarisQPConstants").SLOT_TO_TRIGGERS[e.slot]
    }

    function u(e) {
        return e == null ? void 0 : e.filter
    }

    function c(t) {
        return function(n) {
            var r = e(n, t),
                o = s(t),
                a = u(t),
                i = r.reduce(function(e, t) {
                    return t.triggers && o.some(function(e) {
                        return t.triggers.includes(e)
                    }) && (!a || a[t.id] == null || a[t.id]) && e.push(t), e
                }, []);
            return i[0]
        }
    }
    l.getQPsBySlot = e, l.getTriggersBySlot = s, l.getFilters = u, l.getValidPromotion = c
}), 98)
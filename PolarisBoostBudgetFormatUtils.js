__d("PolarisBoostBudgetFormatUtils", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = function(t) {
            return t.format({
                showCurrencyCode: !1,
                showDecimals: !1,
                showSymbol: !0,
                stripZeros: !0,
                thousandSeparator: !0
            })
        },
        l = function(t) {
            return t.format({
                showCurrencyCode: !1,
                showDecimals: !0,
                showSymbol: !0,
                stripZeros: !0,
                thousandSeparator: !0,
                withExtendedSymbol: !1
            })
        };
    i.formatBudgetNoDecimals = e, i.formatBudgetWithDecimals = l
}), 66)
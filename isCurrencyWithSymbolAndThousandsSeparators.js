__d("isCurrencyWithSymbolAndThousandsSeparators", ["CurrencyConfig", "distinctArray"], (function(t, n, r, o, a, i) {
    "use strict";
    var e;

    function l(e, t) {
        t === void 0 && (t = ",");
        var n = u().find(function(t) {
            return e.startsWith(t)
        });
        if (n == null || n === "") return !1;
        var r = e.slice(n.length);
        return r != null && c(r, t)
    }
    var s = null;

    function u() {
        return s = s || (e || (e = n("distinctArray")))(Object.values(n("CurrencyConfig").allCurrenciesByCode).map(function(e) {
            return e != null && typeof e == "object" ? String(e.symbol) : null
        }).filter(Boolean)), s
    }

    function c(e, t) {
        return new RegExp("^\\d{1,3}(" + t + "\\d{3})*(.d+)?$").test(e)
    }
    a.exports = l
}), null)
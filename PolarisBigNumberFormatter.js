__d("PolarisBigNumberFormatter", ["fbt", "FBLogger", "PolarisBigNumberCJKFormatter", "PolarisIGUIFormat", "PolarisLocales", "getErrorSafe", "intlNumUtils", "intlSummarizeNumber", "memoizeWithArgs"], (function(t, n, r, o, a, i, l, s) {
    "use strict";

    function e(e, t) {
        var n = parseFloat(e);
        if (isNaN(n) || !isFinite(n)) return s._( /*BTDS*/ "N\/A");
        var a = r("PolarisLocales").locale;
        if (a.startsWith("ja_") || a.startsWith("zh_") || a.startsWith("ko_")) return o("PolarisBigNumberCJKFormatter").formatLargeNumberForCJKLocale(n);
        if ((t == null ? void 0 : t.supportSSR) !== !0 && ((t == null ? void 0 : t.supportGlobalIntl) === !1 || !c())) return r("intlNumUtils").formatNumberWithThousandDelimiters(n);
        var i = (t == null ? void 0 : t.shouldShorten) === !0;
        n = i ? Math.floor(o("PolarisIGUIFormat").truncateNumberPrecisionConsumer(n)) : n;
        var l = (t == null ? void 0 : t.supportSSR) === !0 ? r("intlSummarizeNumber")(n, i ? 1 : 0, i ? "SHORT" : "NONE", i ? "ROUND" : "NONE", "HIDE_IF_ZERO") : d(n, t);
        return (t == null ? void 0 : t.shouldDisplayPercentage) === !0 && (l = m(l)), l
    }
    var u = r("memoizeWithArgs")(function(e, t) {
        var n = {
            maximumFractionDigits: 1,
            notation: (t == null ? void 0 : t.shouldShorten) === !0 ? "compact" : "standard"
        };
        return (t == null ? void 0 : t.fixedFloatingPointDigits) !== null && (n.minimumFractionDigits = t == null ? void 0 : t.fixedFloatingPointDigits), new Intl.NumberFormat(e, n)
    }, function(e, t) {
        return JSON.stringify({
            locale: e,
            options: t != null ? t : null
        })
    });

    function c() {
        return "Intl" in window
    }

    function d(e, t) {
        try {
            var n = r("PolarisLocales").locale.replace("_", "-"),
                o = u(n, t);
            return o.format(e)
        } catch (t) {
            return r("FBLogger")("ig_web").catching(r("getErrorSafe")(t)), r("intlNumUtils").formatNumberWithThousandDelimiters(e)
        }
    }

    function m(e) {
        return e + "%"
    }
    l.formatValue = e
}), 226)
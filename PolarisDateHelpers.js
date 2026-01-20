__d("PolarisDateHelpers", ["invariant"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 1,
        u = 12,
        c = 1,
        d = 31,
        m = 1918,
        p = new Date().getFullYear();

    function _(e) {
        return new Date(e.year, e.month - 1, e.day)
    }

    function f(e) {
        return {
            day: e.getDate(),
            month: e.getMonth() + 1,
            year: e.getFullYear()
        }
    }

    function g(e) {
        return _(e).toISOString().split("T")[0]
    }

    function h(e) {
        return e.year + "-" + e.month + "-" + e.day
    }

    function y(e) {
        e != null || s(0, 47309);
        var t = e.split("-");
        return {
            day: parseInt(t[2], 10),
            month: parseInt(t[1], 10),
            year: parseInt(t[0], 10)
        }
    }

    function C() {
        return f(new Date)
    }

    function b() {
        var e = C();
        return babelHelpers.extends({}, e, {
            year: e.year - 1
        })
    }

    function v(e, t) {
        t === void 0 && (t = new Date);
        var n = _(e),
            r = t.getFullYear() - n.getFullYear(),
            o = t.getMonth() - n.getMonth(),
            a = t.getDate() < n.getDate();
        return (o < 0 || o === 0 && a) && r--, r
    }

    function S(e, t) {
        t === void 0 && (t = new Date), t.setDate(t.getDate() + 1);
        var n = _(e),
            r = t.getFullYear() - n.getFullYear(),
            o = t.getMonth() - n.getMonth(),
            a = t.getDate() < n.getDate();
        return (o < 0 || o === 0 && a) && r--, r
    }

    function R(e, t, n) {
        var r = d;
        return t >= n.year && e >= n.month ? r = n.day : [4, 6, 9, 11].includes(e) ? r = 30 : e === 2 && (r = t % 4 === 0 && t % 100 !== 0 || t % 400 === 0 ? 29 : 28), r
    }

    function L(e) {
        var t = new Date(e * 1e3);
        return {
            day: t.getDate(),
            month: t.getMonth() + 1,
            year: t.getFullYear()
        }
    }

    function E(e) {
        if (e == null) return null;
        var t = new Date(e * 1e3);
        return t.toLocaleDateString("default", {
            day: "numeric",
            month: "short"
        })
    }
    l.START_MONTH = e, l.END_MONTH = u, l.START_DAY = c, l.MIN_YEAR = m, l.MAX_YEAR = p, l.dateTypeToDate = _, l.dateToDateType = f, l.dateTypeToIsoStringForLogging = g, l.dateTypeToString = h, l.dateStringToDateType = y, l.getCurrentDateType = C, l.getOneYearAgoDateType = b, l.getAge = v, l.getAgeWithOneDayLeeway = S, l.getMaxDayForMonthAndYear = R, l.pyTimestampToDateType = L, l.pyTimestampToShortDate = E
}), 98)
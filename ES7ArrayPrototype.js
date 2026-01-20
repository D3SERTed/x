__d("ES7ArrayPrototype", ["ES5Array", "ES5ArrayPrototype"], function(e, t, n, r, o, a) {
    var i = t("ES5Array").isArray,
        l = t("ES5ArrayPrototype").indexOf;

    function s(e) {
        return Math.min(Math.max(u(e), 0), Number.MAX_SAFE_INTEGER)
    }

    function u(e) {
        return e = Number(e), isFinite(e) && e !== 0 ? c(e) * Math.floor(Math.abs(e)) : e
    }

    function c(e) {
        return e >= 0 ? 1 : -1
    }
    e = {
        includes: function(t) {
            "use strict";
            if (t !== void 0 && i(this) && !(typeof t == "number" && isNaN(t))) return l.apply(this, arguments) !== -1;
            var e = Object(this),
                n = e.length ? s(e.length) : 0;
            if (n === 0) return !1;
            for (var r = arguments.length > 1 ? u(arguments[1]) : 0, o = r < 0 ? Math.max(n + r, 0) : r, a = isNaN(t) && typeof t == "number"; o < n;) {
                var c = e[o];
                if (c === t || typeof c == "number" && a && isNaN(c)) return !0;
                o++
            }
            return !1
        }
    }, o.exports = e
}, null)
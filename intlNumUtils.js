__d("intlNumUtils", ["FbtHooks", "NumberFormatConsts", "escapeRegex"], (function(t, n, r, o, a, i) {
    var e, l = 3,
        s = ["\u0433\u0440\u043D.", "\u0434\u0435\u043D.", "\u043B\u0432.", "\u043C\u0430\u043D.", "\u0564\u0580.", "\u062C.\u0645.", "\u062F.\u0625.", "\u062F.\u0627.", "\u062F.\u0628.", "\u062F.\u062A.", "\u062F.\u062C.", "\u062F.\u0639.", "\u062F.\u0643.", "\u062F.\u0644.", "\u062F.\u0645.", "\u0631.\u0633.", "\u0631.\u0639.", "\u0631.\u0642.", "\u0631.\u064A.", "\u0644.\u0633.", "\u0644.\u0644.", "\u0783.", "B/.", "Bs.", "Fr.", "kr.", "L.", "p.", "S/."],
        u = {};

    function c(e) {
        return u[e] || (u[e] = new RegExp(e, "i")), u[e]
    }
    var d = c(s.reduce(function(e, t, r) {
        return e + (r ? "|" : "") + "(" + n("escapeRegex")(t) + ")"
    }, ""));

    function m(e, t, r, o, a, i, s) {
        r === void 0 && (r = ""), o === void 0 && (o = "."), a === void 0 && (a = 0), i === void 0 && (i = {
            primaryGroupSize: l,
            secondaryGroupSize: l
        });
        var u = i.primaryGroupSize || l,
            d = i.secondaryGroupSize || u,
            m = s && s.digits,
            _;
        t == null ? _ = e.toString() : typeof e == "string" ? _ = b(e, t) : _ = y(e, t);
        var f = _.split("."),
            g = f[0],
            h = f[1];
        if (Math.abs(parseInt(g, 10)).toString().length >= a) {
            var C = "",
                v = "$1" + r + "$2$3",
                S = "(\\d)(\\d{" + (u - 0) + "})($|\\D)";
            if (C = g.replace(c(S), v), C != g) {
                g = C;
                for (var R = "(\\d)(\\d{" + (d - 0) + "})(" + n("escapeRegex")(r) + ")", L = c(R);
                    (C = g.replace(L, v)) != g;) g = C
            }
        }
        m != null && (g = p(g, m), h = h && p(h, m));
        var E = g;
        return h && (E += o + h), E
    }

    function p(e, t) {
        for (var n = "", r = 0; r < e.length; ++r) {
            var o = t[e.charCodeAt(r) - 48];
            n += o !== void 0 ? o : e[r]
        }
        return n
    }

    function _(t, r) {
        var o = n("NumberFormatConsts").get((e || (e = n("FbtHooks"))).getViewerContext().locale);
        return m(t, r, "", o.decimalSeparator, o.minDigitsForThousandsSeparator, o.standardDecimalPatternInfo, o.numberingSystemData)
    }

    function f(t, r) {
        var o = n("NumberFormatConsts").get((e || (e = n("FbtHooks"))).getViewerContext().locale);
        return m(t, r, o.numberDelimiter, o.decimalSeparator, o.minDigitsForThousandsSeparator, o.standardDecimalPatternInfo, o.numberingSystemData)
    }

    function g(e) {
        return e && Math.floor(Math.log10(Math.abs(e)))
    }

    function h(e, t, n) {
        var r = g(e),
            o = e;
        r < n && (o = e * Math.pow(10, -r + n));
        var a = Math.pow(10, g(o) - n + 1),
            i = Math.round(o / a) * a;
        return r < n && (i /= Math.pow(10, -r + n), t == null) ? f(i, n - r - 1) : f(i, t)
    }

    function y(e, t) {
        var n = t == null ? 0 : t,
            r = Math.pow(10, n),
            o = (Math.round(e * r) / r).toString();
        if (!n || o.indexOf("e-") !== -1) return o;
        var a = o.indexOf("."),
            i = 0;
        a === -1 ? (o += ".", i = n) : i = n - (o.length - a - 1);
        for (var l = 0, s = i; l < s; l++) o += "0";
        return o
    }
    var C = function(t, n) {
        for (var e = t, r = 0; r < n; r++) e += "0";
        return e
    };

    function b(e, t) {
        var n = e.indexOf("."),
            r = n === -1 ? e : e.slice(0, n),
            o = n === -1 ? "" : e.slice(n + 1);
        return t != null ? r + "." + C(o.slice(0, t), t - o.length) : r
    }

    function v(e, t, r) {
        r === void 0 && (r = "");
        var o = R(),
            a = e;
        o && (a = e.split("").map(function(e) {
            return o[e] || e
        }).join("").trim()), a = a.replace(/^[^\d]*\-/, ""), a = a.replace(d, "");
        var i = n("escapeRegex")(t),
            l = n("escapeRegex")(r),
            s = c("^[^\\d]*\\d.*" + i + ".*\\d[^\\d]*$");
        if (!s.test(a)) {
            var u = c("(^[^\\d]*)" + i + "(\\d*[^\\d]*$)");
            if (u.test(a)) return a = a.replace(u, "$1$2"), S(a);
            var m = c("^[^\\d]*[\\d " + n("escapeRegex")(l) + "]*[^\\d]*$");
            return m.test(a) || (a = ""), S(a)
        }
        var p = c("(^[^\\d]*[\\d " + l + "]*)" + i + "(\\d*[^\\d]*$)");
        return a = p.test(a) ? a.replace(p, "$1$2") : "", S(a)
    }

    function S(e) {
        var t = e.replace(/[^0-9\u0001\u0002]/g, "").replace("", ".").replace("", "-"),
            n = Number(t);
        return t === "" || isNaN(n) ? null : n
    }

    function R() {
        var t = n("NumberFormatConsts").get((e || (e = n("FbtHooks"))).getViewerContext().locale),
            r = {},
            o = t.numberingSystemData && t.numberingSystemData.digits;
        if (o == null) return null;
        for (var a = 0; a < o.length; a++) r[o.charAt(a)] = a.toString();
        return r
    }

    function L(t) {
        var r = n("NumberFormatConsts").get((e || (e = n("FbtHooks"))).getViewerContext().locale);
        return v(t, r.decimalSeparator || ".", r.numberDelimiter)
    }
    var E = {
        formatNumber: _,
        formatNumberRaw: m,
        formatNumberWithThousandDelimiters: f,
        formatNumberWithLimitedSigFig: h,
        parseNumber: L,
        parseNumberRaw: v,
        truncateLongNumber: b,
        getFloatString: function(t, n, r) {
            var e = String(t),
                o = e.split("."),
                a = E.getIntegerString(o[0], n);
            return o.length === 1 ? a : a + r + o[1]
        },
        getIntegerString: function(t, n) {
            var e = n;
            e === "" && (e = ",");
            for (var r = String(t), o = /(\d+)(\d{3})/; o.test(r);) r = r.replace(o, "$1" + e + "$2");
            return r
        }
    };
    a.exports = E
}), null)
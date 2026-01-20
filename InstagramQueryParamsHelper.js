__d("InstagramQueryParamsHelper", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        return e === void 0 && (e = {}), Object.keys(e).map(function(t) {
            var n = e[t];
            if (!(!n && typeof n != "string")) {
                var r = encodeURIComponent(n),
                    o = encodeURIComponent(t);
                return o + "=" + r
            }
        }).filter(function(e) {
            return e !== void 0
        }).join("&")
    }

    function l(t, n) {
        n === void 0 && (n = {});
        var r = !t.includes("?"),
            o = r ? "?" : "&",
            a = e(n);
        return a ? "" + t + o + a : t
    }

    function s(e) {
        if (e === "") return {};
        var t = e;
        return e.includes("?") && (t = e.split("?")[1]), t.split("&").reduce(function(e, t) {
            var n, r = t.split("="),
                o = r[0],
                a = r[1];
            return babelHelpers.extends({}, e, (n = {}, n[decodeURIComponent(o)] = decodeURIComponent(a), n))
        }, {})
    }
    i.buildQueryParams = e, i.appendQueryParams = l, i.getQueryParams = s
}), 66)
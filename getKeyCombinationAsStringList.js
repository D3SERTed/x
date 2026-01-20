__d("getKeyCombinationAsStringList", ["getKeyboardKeyAsString"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["alt", "command", "shift"];

    function s(t) {
        var n = (t == null ? void 0 : t.key) != null ? t.key.toLowerCase() : null,
            o = n != null ? r("getKeyboardKeyAsString")(n) : null,
            a = [],
            i = [];
        return e.filter(function(e) {
            return (t == null ? void 0 : t[e]) === !0
        }).map(function(e) {
            return r("getKeyboardKeyAsString")(e)
        }).concat(o != null ? [o] : []).forEach(function(e) {
            var t = e[0],
                n = e[1];
            a.push(t), i.push(n != null ? n : t)
        }), [a, i]
    }
    l.default = s
}), 98)
__d("PolarisEmojiHelper", ["emoji-regex-text", "strip-variation-selectors"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = /\r|\n|\s/,
        u = /[0-9]|#|\*/;

    function c(t) {
        if (e == null && (e = r("emoji-regex-text")()), u.test(t)) return !1;
        var n = e.test(t);
        return e.lastIndex = 0, n
    }

    function d(e) {
        var t = r("strip-variation-selectors")(e);
        for (var n of t)
            if (!(c(n) || s.test(n))) return !1;
        return !0
    }
    var m = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "#", "*"];

    function p(t, n) {
        if (t === "") return [""];
        e == null && (e = r("emoji-regex-text")());
        for (var o = [], a = 0, i;
            (i = e.exec(t)) !== null;)
            if (i && m.includes(i[0]) !== !0) {
                a < i.index && o.push(t.slice(a, i.index));
                var l = i[0];
                o.push(n ? n(l, i.index) : l), a = i.index + l.length
            } return a < t.length && o.push(t.slice(a, t.length)), o
    }

    function _(e) {
        return e.map(function(e) {
            return String.fromCodePoint.apply(String, e)
        })
    }
    l.isAllEmoji = d, l.splitStrWithEmoji = p, l.emojiListFromCodePoint = _
}), 98)
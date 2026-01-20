__d("WebBloksMatchesRegex", ["WebBloksRegexUtils"], (function(t, n, r, o, a, i, l) {
    function e(e, t, n) {
        var r = o("WebBloksRegexUtils").extractPatternAndFlags(n),
            a = r.normalizedPattern,
            i = r.flags,
            l = new RegExp(a, i);
        return !!t.match(l)
    }
    l.default = e
}), 98)
__d("getUnwrappedFbt", ["FbtResultGK"], (function(t, n, r, o, a, i) {
    function e(e) {
        var t = e.contents,
            r = n("FbtResultGK").inlineMode,
            o = n("FbtResultGK").shouldReturnFbtResult;
        if (!o && r !== "REPORT") return (t == null ? void 0 : t.length) === 1 && typeof t[0] == "string" ? t[0] : t
    }
    a.exports = e
}), null)
__d("isFacebookURI", [], (function(t, n, r, o, a, i) {
    var e = null,
        l = ["http", "https"];

    function s(t) {
        return e || (e = new RegExp("(^|\\.)facebook\\.com$", "i")), t.isEmpty() && t.toString() !== "#" ? !1 : !t.getDomain() && !t.getProtocol() ? !0 : l.indexOf(t.getProtocol()) !== -1 && e.test(t.getDomain())
    }
    s.setRegex = function(t) {
        e = t
    }, i.default = s
}), 66)
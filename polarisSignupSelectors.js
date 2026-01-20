__d("polarisSignupSelectors", ["mapObject"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 6;

    function u(e, t) {
        var n;
        return !!(!(t == null || (n = t.fields) == null || (n = n[e]) == null) && n.validated)
    }

    function c(t) {
        return t && typeof t == "object" ? (e || (e = r("mapObject")))(t, function() {
            return !0
        }) : {}
    }

    function d(e, t, n) {
        n === void 0 && (n = {
            isOnlyError: !1
        });
        var r = !!e[t];
        return n.isOnlyError ? Object.keys(e).length === 1 && r : r
    }

    function m(e, t) {
        var n;
        return t == null || (n = t.fields) == null || (n = n[e]) == null ? void 0 : n.error
    }

    function p(e, t) {
        var n;
        return t == null || (n = t.fields) == null || (n = n[e]) == null ? void 0 : n.value
    }

    function _(e) {
        return e ? p("username", e) : null
    }

    function f(e, t, n) {
        n === void 0 && (n = !0);
        var r = e.needEmailOrPhone,
            o = e.needPassword,
            a = t.emailOrPhone,
            i = t.password,
            l = t.username,
            u = r === !0 && (a == null || a === ""),
            c = l == null || l === "",
            d = o === !0 && (i == null || i.length < s);
        return u || n && c || d
    }
    l.isAccepted = u, l.getAllErrorsFromSignupResponse = c, l.getErrorFromSignupResponse = d, l.getErrorFromSignupResult = m, l.getValueFromSignupResult = p, l.getUsernameFromSignupResult = _, l.getSubmitDisabled = f
}), 98)
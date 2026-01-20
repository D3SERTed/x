__d("IGWebSession", ["FBLogger", "Random", "WebStorage"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 36,
        u = 6,
        c = Math.pow(s, u),
        d = 1800 * 1e3;

    function m(e) {
        return e == null || Number.isFinite(e) === !1 || e <= 0 ? null : e
    }

    function p(e) {
        if (e == null) return null;
        var t = parseInt(e, 10);
        return "" + t !== e ? (r("FBLogger")("ig_web_session").warn("Expected the ig web session expiry time to parse as an integer. Found `%s`.", String(e)), null) : m(t)
    }

    function _(e) {
        return e == null ? null : e.length !== u ? (r("FBLogger")("ig_web_session").warn("Expected the ig web session id to be a %d character string. It was %d character(s). Received `%s`.", u, e.length, e), null) : /^[a-z0-9]+$/.test(e) === !1 ? (r("FBLogger")("ig_web_session").warn("Expected the ig web session ID to be a base-%d encoded string. Received `%s`.", s, e), null) : e
    }

    function f(e) {
        if (e == null) return null;
        if (typeof e != "string" && !(e instanceof String)) return r("FBLogger")("ig_web_session").warn("A non-string value was passed to `coerceSession`. This should be impossible according to this method's Flow type. The value was `%s`.", e), null;
        var t = e.split(":"),
            n = t[0],
            o = t[1],
            a = p(o),
            i = _(n);
        return a == null || i == null ? null : {
            expiryTime: a,
            id: i
        }
    }

    function g() {
        var e = Math.floor(o("Random").random() * c),
            t = e.toString(s);
        return "0".repeat(u - t.length) + t
    }
    var h = null;

    function y() {
        return h == null && (h = g()), h
    }

    function C(t) {
        t === void 0 && (t = Date.now());
        var n = (e || (e = r("WebStorage"))).getLocalStorageForRead();
        if (n == null) return null;
        try {
            var o = f(n.getItem("IGSession"));
            return o && t < o.expiryTime ? o : null
        } catch (e) {
            return null
        }
    }

    function b() {
        var t = (e || (e = r("WebStorage"))).getSessionStorageForRead();
        if (t == null) return null;
        var n = _(t.getItem("IGTabId"));
        if (n == null) {
            var o = (e || (e = r("WebStorage"))).getSessionStorage();
            if (o == null) return null;
            var a = g();
            return e.setItemGuarded(o, "IGTabId", a), a
        }
        return n
    }

    function v(t) {
        if (t !== void 0 && m(t) == null) {
            r("FBLogger")("ig_web_session").warn("`IGWebSession.extend()` was passed an invalid target expiry time `%s`.", t);
            return
        }
        var n = Date.now(),
            o = t != null ? t : n + d,
            a = C(n);
        if (!(a && a.expiryTime >= o || o <= n)) {
            var i = (e || (e = r("WebStorage"))).getLocalStorage();
            if (i != null) {
                var l = a == null ? g() : a.id;
                (e || (e = r("WebStorage"))).setItemGuarded(i, "IGSession", l + ":" + o)
            }
        }
    }

    function S() {
        var e;
        return (e = C()) == null ? void 0 : e.id
    }

    function R() {
        var e, t, n = y(),
            r = (e = S()) != null ? e : "",
            o = (t = b()) != null ? t : "";
        return r + ":" + o + ":" + n
    }

    function L() {
        return y()
    }
    l.getTabId = b, l.extend = v, l.getSessionId = S, l.getId = R, l.getPageId_DO_NOT_USE = L
}), 98)
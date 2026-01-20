__d("BarcelonaWebStorage", ["WebStorage"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
            function t(e) {
                this.$1 = e
            }
            var n = t.prototype;
            return n.getItem = function(t) {
                return this.$1.getItem(t)
            }, n.removeItem = function(t) {
                this.$1.removeItem(t)
            }, n.setItemGuarded = function(n, o) {
                return (e || (e = r("WebStorage"))).setItemGuarded(this.$1, n, o)
            }, n.setItemOrThrow = function(t, n) {
                this.$1.setItem(t, n)
            }, t
        })(),
        u = (function() {
            function e() {
                this.$1 = new Map
            }
            var t = e.prototype;
            return t.getItem = function(t) {
                return this.$1.get(t)
            }, t.removeItem = function(t) {
                this.$1.delete(t)
            }, t.setItemGuarded = function(t, n) {
                return this.setItemOrThrow(t, n)
            }, t.setItemOrThrow = function(t, n) {
                this.$1.set(t, n)
            }, e
        })(),
        c = new u;

    function d() {
        var t = (e || (e = r("WebStorage"))).getLocalStorage();
        return t == null ? c : new s(t)
    }

    function m() {
        var t = (e || (e = r("WebStorage"))).getLocalStorageForRead();
        return t == null ? c : new s(t)
    }

    function p() {
        var t = (e || (e = r("WebStorage"))).getSessionStorage();
        return t == null ? c : new s(t)
    }

    function _() {
        var t = (e || (e = r("WebStorage"))).getSessionStorageForRead();
        return t == null ? c : new s(t)
    }
    l.getLocalStorage = d, l.getLocalStorageForRead = m, l.getSessionStorage = p, l.getSessionStorageForRead = _
}), 98)
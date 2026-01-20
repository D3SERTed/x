__d("WormIDbTransaction", ["WAResolvable", "WormIDbStore"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function(e) {
            function t() {
                var t, n = "WormUnknownError";
                return t = e.call(this, n) || this, t.name = n, t.message = n, t
            }
            return babelHelpers.inheritsLoose(t, e), t
        })(babelHelpers.wrapNativeSuper(Error)),
        s = (function(e) {
            function t() {
                var t, n = "WormUnknownAbortError";
                return t = e.call(this, n) || this, t.name = n, t.message = n, t
            }
            return babelHelpers.inheritsLoose(t, e), t
        })(babelHelpers.wrapNativeSuper(Error)),
        u = (function() {
            function t(t, n, r, a, i) {
                var l = this;
                this.$1 = t, this.$2 = new(o("WAResolvable")).Resolvable, this.$1.oncomplete = function() {
                    l.$2.resolve()
                }, this.$1.onerror = function(t) {
                    var n, r, o, a = (n = (r = (o = t.target) == null ? void 0 : o.error) != null ? r : l.$1.error) != null ? n : new e;
                    l.$2.reject(a)
                }, this.$1.onabort = function(e) {
                    var t, n, r, o = (t = (n = (r = e.target) == null ? void 0 : r.error) != null ? n : l.$1.error) != null ? t : new s;
                    l.$2.reject(o)
                }, this.$3 = a.reduce(function(e, t) {
                    var a;
                    return babelHelpers.extends({}, e, (a = {}, a[t] = new(o("WormIDbStore")).WormIDbStore(t, l.$1, n, r, i[t]), a))
                }, {})
            }
            var n = t.prototype;
            return n.commit = function() {
                var e, t;
                return (e = (t = this.$1).commit) == null || e.call(t), this.$2.promise
            }, n.abort = function() {
                this.$2.isSettled || this.$1.abort()
            }, babelHelpers.createClass(t, [{
                key: "stores",
                get: function() {
                    return this.$3
                }
            }])
        })();
    l.WormIDbTransaction = u
}), 98)
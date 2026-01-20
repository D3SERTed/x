__d("polarisReducerRegistry", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
            function e() {
                this.$1 = function(e) {}, this.$2 = {}
            }
            var t = e.prototype;
            return t.getReducers = function() {
                return babelHelpers.extends({}, this.$2)
            }, t.register = function(t, n) {
                var e;
                this.$2 = babelHelpers.extends({}, this.$2, (e = {}, e[t] = n, e)), this.$1(this.getReducers())
            }, t.setChangeListener = function(t) {
                this.$1 = t
            }, e
        })(),
        l = new e;
    i.reducerRegistry = l
}), 66)
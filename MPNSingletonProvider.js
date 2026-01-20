__d("MPNSingletonProvider", [], function(e, t, n, r, o, a) {
    "use strict";
    e = (function() {
        function e(e) {
            this.$1 = null, this.$2 = e
        }
        var t = e.prototype;
        return t.get = function() {
            return this.$1 == null && (this.$1 = this.$2()), this.$1
        }, t.clear = function() {
            this.$1 = null
        }, e
    })(), a.default = e
}, 66)
__d("CAAWebAccessFlowVersionSingleton", [], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
            function e() {
                this.$1 = "LEGACY_FLOW"
            }
            var t = e.prototype;
            return t.getAccessFlowVersion = function() {
                return this.$1
            }, t.setAccessFlowVersion = function(t) {
                this.$1 = t
            }, e
        })(),
        s = new e;
    l.default = s
}), 98)
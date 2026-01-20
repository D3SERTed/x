__d("PolarisGNVManager", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        function e() {
            this.$1 = null
        }
        var t = e.prototype;
        return t.setGestureTrackingData = function(t, n, r) {
            this.$1 = {
                containerModule: t,
                tracking: r,
                trackingNodes: n
            }
        }, t.getGestureTrackingData = function() {
            return this.$1
        }, t.clearGestureTrackingData = function() {
            this.$1 = null
        }, e
    })();
    i.default = e
}), 66)
__d("PolarisViewpointSnapshot", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        function e(e) {
            Object.assign(this, e)
        }
        var t = e.prototype;
        return t.getTimeSpent = function() {
            return this.snapshotTime - this.enterTime
        }, t.ping_DEBUG = function() {
            this.pingTime_DEBUG = Date.now()
        }, e
    })();
    i.ViewpointSnapshot = e
}), 66)
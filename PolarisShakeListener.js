__d("PolarisShakeListener", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        return e * e
    }
    var l = e(30),
        s = 100,
        u = 10,
        c = (function() {
            function t() {
                var t = this;
                this.$1 = function(n) {
                    var r = Date.now();
                    if (!(r < t.lastSeen + u)) {
                        t.lastSeen = r;
                        var o = n.accelerationIncludingGravity;
                        if (o)
                            if (t.noShakeSamples < s) t.noShakeSamples++;
                            else {
                                var a = o.x,
                                    i = o.y,
                                    c = o.z;
                                t.noShakeSamples > s ? e(a - t.ax) + e(i - t.ay) + e(c - t.az) > l && (t.onShake && t.onShake(), t.noShakeSamples = 0) : t.noShakeSamples++, t.ax = a, t.ay = i, t.az = c
                            }
                    }
                }, this.reset(), this.hasDeviceMotion = "ondevicemotion" in window
            }
            var n = t.prototype;
            return n.reset = function() {
                this.ax = 0, this.ay = 0, this.az = 0, this.lastSeen = Date.now(), this.noShakeSamples = 0, this.onShake = null
            }, n.start = function(t) {
                this.hasDeviceMotion && (this.reset(), this.onShake = t, window.addEventListener("devicemotion", this.$1, !1))
            }, n.stop = function() {
                this.hasDeviceMotion && (this.reset(), window.removeEventListener("devicemotion", this.$1, !1))
            }, t
        })();
    i.default = c
}), 66)
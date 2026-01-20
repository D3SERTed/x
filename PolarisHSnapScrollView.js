__d("PolarisHSnapScrollView", ["FBLogger", "clamp", "justknobx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e(e) {
            this.$2 = 0, this.$1 = e
        }
        var t = e.prototype;
        return t.getProperties = function() {
            return this.$1
        }, t.setProperties = function(t) {
            this.$1 = t
        }, t.getScroll = function() {
            return this.$2
        }, t.setScroll = function(t) {
            if (isNaN(t)) {
                r("justknobx")._("89") && r("FBLogger")("ig_web").mustfix("Scroll set to an invalid value: %s", t), this.$2 = 0;
                return
            }
            this.$2 = t
        }, t.getItemOffset = function(t) {
            var e = this.$1,
                n = e.itemWidth,
                o = e.offsetWidth,
                a = r("clamp")(t, 0, this.getMaxIndex()),
                i = Array.isArray(n) ? n.reduce(function(e, t, n) {
                    return n < a ? e + t : e
                }, 0) : n * a;
            return Array.isArray(n) && a === n.length - 1 ? Math.min(i - (o - n[n.length - 1]), this.getMaxOffset()) : Math.min(i, this.getMaxOffset())
        }, t.getMaxOffset = function() {
            var e = this.$1,
                t = e.gutterWidth,
                n = e.itemCount,
                r = e.itemWidth,
                o = e.offsetWidth,
                a = Array.isArray(r) ? r.reduce(function(e, t) {
                    return e + t
                }, 0) : n * r,
                i = Array.isArray(r) ? r[r.length - 1] : o;
            return Math.max(0, a + t * 2 - i)
        }, t.getMaxIndex = function() {
            var e = this.$1,
                t = e.gutterWidth,
                n = e.itemCount,
                o = e.itemWidth,
                a = this.getMaxOffset(),
                i = NaN;
            return Array.isArray(o) ? o.reduce(function(e, n, r) {
                return e > a + t ? e : (i = r, e + n)
            }, 0) : i = Math.ceil((a + t) / o), r("clamp")(i, 0, n - 1)
        }, t.getNearestIndex = function() {
            var e = this.$1.itemCount,
                t = this.getVisible(),
                n = t.endPct,
                o = t.startPct,
                a = o <= 0,
                i = Math.floor(n + .5) >= e,
                l = this.getMaxIndex();
            return i && !a ? l : r("clamp")(Math.floor(o + .5), 0, l)
        }, t.getVisible = function() {
            var e = this.$1,
                t = e.gutterWidth,
                n = e.itemWidth,
                o = e.offsetWidth,
                a = this.$2 - t,
                i = a + o;
            if ((isNaN(a) || isNaN(i)) && r("justknobx")._("89") && r("FBLogger")("ig_web").mustfix("Invalid visibility positions (Start: " + a + ", End: " + i + ")"), Array.isArray(n)) {
                var l = null,
                    s = null;
                return n.reduce(function(e, t, n) {
                    var r = Math.round(i - (e + t));
                    return r <= 0 && l == null && (l = +((t + r) / t + n).toFixed(2)), e + t > a && s == null && (s = +((a - e) / t + n).toFixed(2)), e + t
                }, 0), {
                    end: i,
                    endPct: l != null ? l : 0,
                    start: a,
                    startPct: l != null ? l : 0
                }
            }
            return {
                end: i,
                endPct: i / n,
                start: a,
                startPct: a / n
            }
        }, t.copy = function(n, r) {
            n === void 0 && (n = {});
            var t = new e(babelHelpers.extends({}, this.$1, n));
            return t.setScroll(r != null ? r : this.$2), t
        }, e
    })();
    l.default = e
}), 98)
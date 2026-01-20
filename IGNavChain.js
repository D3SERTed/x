__d("IGNavChain", ["getTopMostRouteInfo"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 3,
        s = 7,
        u = (function() {
            function t(e) {
                var t = this;
                this.$2 = {}, this.$4 = 1, this.$5 = "", this.$11 = function(e) {
                    var n, r, o = e.class,
                        a = e.module,
                        i = e.tap_point,
                        l = e.ts;
                    return {
                        className: o,
                        pageID: (n = (r = t.$6) == null || r.tracePolicyMapper == null ? void 0 : r.tracePolicyMapper(a)) != null ? n : a,
                        tapPoint: i,
                        ts: l
                    }
                }, this.$12 = function(e) {
                    var n, r = e.className,
                        o = e.pageID,
                        a = e.seqID,
                        i = e.tapPoint;
                    return r + ":" + o + ":" + a + ":" + i + (((n = t.$6) == null ? void 0 : n.logExtraEmptyFields) === !0 ? "::::" : "")
                }, this.$3 = [], this.$6 = e
            }
            var n = t.prototype;
            return n.$7 = function(t) {
                return this.$2[t] == null && (this.$2[t] = this.$4++), this.$2[t]
            }, n.pushNav = function(t) {
                this.$3.push(this.$8(t)), this.$9()
            }, n.popNav = function() {
                this.$3.pop(), this.$9()
            }, n.replaceNav = function(t) {
                this.$3.pop(), this.$3.push(this.$8(t)), this.$9()
            }, n.last = function() {
                return this.$3[this.$3.length - 1]
            }, n.$8 = function(t) {
                var e = t.className.replace(/\..*/g, "");
                return babelHelpers.extends({}, t, {
                    className: e,
                    seqID: this.$7(t.ts)
                })
            }, n.$10 = function(t) {
                var e = this;
                this.$3 = t.map(function(t) {
                    return e.$8(t)
                })
            }, n.resetWithRouterState = function(t) {
                var e, n = r("getTopMostRouteInfo")(t),
                    o = n.productAttribution;
                this.resetWithProductAttribution((e = o.v2) != null ? e : [])
            }, n.resetWithProductAttribution = function(t) {
                var e = t.slice().reverse().map(this.$11);
                this.$10(e), this.$9()
            }, n.$9 = function() {
                var t, n = this.$3.length,
                    r = n - e - s;
                r > 0 ? this.$5 = [].concat(this.$3.slice(0, e).map(this.$12), ["TRUNCATEDx" + r], this.$3.slice(-s).map(this.$12)).join(",") : this.$5 = this.$3.map(this.$12).join(","), (t = this.$6) == null || t.onNavChainChange == null || t.onNavChainChange(this.getNavChainForSend())
            }, n.getNavChainForSend = function() {
                return this.$5
            }, t.init = function(n) {
                this.$1 == null && (this.$1 = new t(n))
            }, t.getInstance = function() {
                return this.$1
            }, t
        })();
    u.$1 = null, l.default = u
}), 98)
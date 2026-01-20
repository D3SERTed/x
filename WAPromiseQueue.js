__d("WAPromiseQueue", ["Promise"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = (function() {
            function t(t) {
                t === void 0 && (t = -1), this.$1 = (e || (e = n("Promise"))).resolve(), this.$3 = 0, this.$2 = t
            }
            var r = t.prototype;
            return r.wait = function() {
                return this.$1
            }, r.enqueueHandlers = function(t, n, r) {
                var e = this;
                this.$3++;
                var o = this.$1.then(function() {
                        return t
                    }).then(n, r),
                    a = o.then();
                return this.$1 = u(o, this.$2).finally(function() {
                    e.$3--
                }), a
            }, r.enqueue = function(t) {
                var e = this;
                this.$3++;
                var n = this.$1.then(t),
                    r = n.then();
                return this.$1 = u(n, this.$2).finally(function() {
                    e.$3--
                }), r
            }, r.size = function() {
                return this.$3
            }, t
        })(),
        s = (function() {
            function t(e) {
                e === void 0 && (e = -1), this.$1 = new Map, this.$2 = e
            }
            var r = t.prototype;
            return r.waitIfPending = function(t) {
                return this.$1.get(t)
            }, r.wait = function(r) {
                return this.$1.get(r) || (e || (e = n("Promise"))).resolve()
            }, r.enqueueHandlers = function(t, n, r, o) {
                var e = this.wait(t).then(function() {
                    return n
                }).then(r, o);
                return this.$3(t, e)
            }, r.enqueue = function(t, n) {
                var e = this.wait(t).then(n);
                return this.$3(t, e)
            }, r.$3 = function(t, n) {
                var e = this,
                    r = n.then(),
                    o, a = function() {
                        e.$1.get(t) === o && e.$1.delete(t)
                    };
                return o = u(n, this.$2).then(a, a), this.$1.set(t, o), r
            }, t
        })();

    function u(t, r) {
        return r >= 0 ? new(e || (e = n("Promise")))(function(e) {
            var n = function() {
                return void e()
            };
            t.then(n, n), setTimeout(n, r)
        }) : t.then(c, c)
    }

    function c() {}
    i.PromiseQueue = l, i.PromiseQueueMap = s
}), 66)
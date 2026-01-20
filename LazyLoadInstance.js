__d("LazyLoadInstance", ["asyncToGeneratorRuntime", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            LOADING: 1,
            NOT_READY: 0,
            READY: 2
        },
        s = (function() {
            function t(t, n) {
                this.$1 = {
                    instantiate: n,
                    moduleReference: t,
                    stage: e.NOT_READY
                }
            }
            var o = t.prototype;
            return o.get = function(n) {
                switch (this.$1.stage) {
                    case e.NOT_READY:
                        r("promiseDone")(this.$2(this.$1), n);
                        break;
                    case e.LOADING:
                        r("promiseDone")(this.$1.instancePromise, n);
                        break;
                    case e.READY:
                        n(this.$1.instance);
                        break
                }
            }, o.getNow = function() {
                return this.$1.stage === e.READY ? this.$1.instance : null
            }, o.preload = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    this.$1.stage === e.NOT_READY && (yield this.$2(this.$1))
                });

                function r() {
                    return t.apply(this, arguments)
                }
                return r
            })(), o.$2 = function(n) {
                var t = this,
                    r = n.instantiate,
                    o = n.moduleReference,
                    a = o.load().then(function(n) {
                        var o = r(n);
                        return t.$1 = {
                            instance: o,
                            stage: e.READY
                        }, o
                    });
                return this.$1 = {
                    instancePromise: a,
                    stage: e.LOADING
                }, a
            }, t
        })();
    l.default = s
}), 98)
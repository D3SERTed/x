__d("PolarisQueryStore", ["PolarisQueryCache", "asyncToGeneratorRuntime", "getErrorSafe", "justknobx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e(e, t) {
            this.$3 = new Set, this.$4 = new Map, this.$5 = new Map, this.$2 = e, this.$1 = t != null ? t : new(r("PolarisQueryCache"))
        }
        var t = e.prototype;
        return t.loadGetQuery = function(t, n, r) {
            var e = this.$1.getGetQueryRef(t, r != null);
            return this.$3.has(e) || (this.$1.hasQuery(e) || this.$1.loadGetQuery(e, n, r), this.$3.add(e)), e
        }, t.loadPostQuery = function(t, n, r) {
            var e = this.$1.getPostQueryRef(t, r != null);
            return this.$3.has(e) || (this.$1.hasQuery(e) || this.$1.loadPostQuery(e, n, r), this.$3.add(e)), e
        }, t.refetchGetQuery = function(t, n) {
            this.invalidate(t), this.$1.loadGetQuery(t, n), this.$3.add(t)
        }, t.refetchPostQuery = function(t, n) {
            this.invalidate(t), this.$1.loadPostQuery(t, n), this.$3.add(t)
        }, t.addGetSetup = function(t, n) {
            var e = this;
            return this.$6(t, n, function() {
                return e.$1.getGetQuery(t)
            })
        }, t.addPostSetup = function(t, n) {
            var e = this;
            return this.$6(t, n, function() {
                return e.$1.getPostQuery(t)
            })
        }, t.$6 = function(t, o, a) {
            var e = this,
                i = this.$4.get(t);
            if (i == null) {
                var l = a();
                if (l.status === "SUCCESS" && (t == null ? void 0 : t.isPreloaded) === !0 && r("justknobx")._("1759")) {
                    try {
                        this.$2.dispatch(o(l.response)), i = {
                            cleanup: function() {
                                return e.$1.dispose(t)
                            },
                            status: "SUCCESS"
                        }
                    } catch (e) {
                        var s = r("getErrorSafe")(e);
                        i = {
                            error: s,
                            status: "ERROR"
                        }
                    }
                    return this.$4.set(t, i), i
                }
                i = {
                    promise: n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                        if (l.status === "LOADING") {
                            if (yield l.promise, !e.$4.has(t)) return;
                            l = a()
                        }
                        if (l.status === "SUCCESS") {
                            try {
                                yield e.$2.dispatch(o(l.response))
                            } catch (o) {
                                var n = r("getErrorSafe")(o);
                                e.$4.set(t, {
                                    error: n,
                                    status: "ERROR"
                                });
                                return
                            }
                            if (!e.$4.has(t)) return;
                            e.$4.set(t, {
                                cleanup: function() {
                                    return e.$1.dispose(t)
                                },
                                status: "SUCCESS"
                            })
                        } else l.status === "ERROR" && e.$4.set(t, {
                            error: l.error,
                            status: "ERROR"
                        })
                    })(),
                    status: "LOADING"
                }, this.$4.has(t) || this.$4.set(t, i)
            }
            return i
        }, t.getGetResponse = function(t) {
            return this.$5.has(t) || this.$5.set(t, this.$1.retain(t)), this.$1.getGetQuery(t)
        }, t.getPostResponse = function(t) {
            return this.$5.has(t) || this.$5.set(t, this.$1.retain(t)), this.$1.getPostQuery(t)
        }, t.invalidate = function(t) {
            this.$3.delete(t), this.$4.delete(t);
            var e = this.$5.get(t);
            e != null && (e(), this.$5.delete(t)), this.$1.dispose(t)
        }, e
    })();
    l.default = e
}), 98)
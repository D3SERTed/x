__d("PolarisQueryCache", ["FBLogger", "InteractionTracing", "PolarisInstapi", "PolarisQueryPreloaderCache", "Promise", "QuickPerformanceLogger", "asyncToGeneratorRuntime", "err", "filterObject", "getErrorSafe", "justknobx", "qpl", "stableStringify"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(e) {
        var t = e[0],
            n = e[1];
        return [t, r("filterObject")(n == null ? void 0 : n.body, function(e) {
            return e != null
        }), r("filterObject")(n == null ? void 0 : n.path, function(e) {
            return e != null
        }), r("filterObject")(n == null ? void 0 : n.query, function(e) {
            return e != null
        })]
    }

    function c(e, t) {
        return r("stableStringify")([e, u(t)])
    }
    var d = 0;

    function m(e, t) {
        (s || (s = r("QuickPerformanceLogger"))).markerEnd(r("qpl")._(27465925, "1360"), t ? 2 : 3, e)
    }
    var p = (function() {
        function t() {
            this.$1 = new Map, this.$2 = new Map, this.$3 = new Map, this.$4 = 0
        }
        var a = t.prototype;
        return a.getGetQueryRef = function(t, n) {
            return this.$5("GET", t, n)
        }, a.getPostQueryRef = function(t, n) {
            return this.$5("POST", t, n)
        }, a.$5 = function(t, n, r) {
            var e = c(t, n),
                o = this.$1.get(e);
            return o == null && (o = {
                isPreloaded: r,
                key: e,
                query: n
            }, this.$1.set(e, o)), o
        }, a.loadGetQuery = function(t, n, r) {
            this.$6(t, o("PolarisInstapi").apiGet, n, r)
        }, a.loadPostQuery = function(t, n, r) {
            this.$6(t, o("PolarisInstapi").apiPost, n, r)
        }, a.$6 = function(t, n, o, a) {
            var e = this;
            if (!this.$1.has(t.key)) throw r("err")("Query ref %s not found", t.query[0]);
            a != null ? this.$7(a, t, function() {
                r("InteractionTracing").getPendingInteractions().forEach(function(e) {
                    e.addAnnotationInt("did_load_preload_query_with_network", 1)
                }), e.$8(t, n, o)
            }) : (r("InteractionTracing").getPendingInteractions().forEach(function(e) {
                e.addAnnotationInt("did_load_preload_query_with_network", 1)
            }), this.$8(t, n, o))
        }, a.$8 = function(t, n, r) {
            var e = this.$2,
                o = t.query,
                a = o[0],
                i = o[1],
                l = n(a, i, r).then(function(e) {
                    return e.data
                }),
                s = {
                    promise: l.then(function(n) {
                        e.has(t) && e.set(t, {
                            response: n,
                            status: "SUCCESS"
                        })
                    }).catch(function(n) {
                        e.has(t) && e.set(t, {
                            error: n,
                            status: "ERROR"
                        })
                    }),
                    status: "LOADING"
                };
            e.set(t, s)
        }, a.$7 = function(t, n, a) {
            var e = d++;
            (s || (s = r("QuickPerformanceLogger"))).markerStart(r("qpl")._(27465925, "1360"), e);
            var i = o("PolarisQueryPreloaderCache").hasPreloadedQuery(t);
            if (s.markerAnnotate(r("qpl")._(27465925, "1360"), {
                    bool: {
                        preload_ready_on_load: i
                    },
                    string: {
                        api: n.query[0]
                    }
                }, {
                    instanceKey: e
                }), i) {
                var l = this.$9(t, n);
                m(e, l), l || a()
            } else this.$10(t, n, a, e)
        }, a.$10 = function(r, a, i, l) {
            var t = this,
                s = new(e || (e = n("Promise")))(function(e) {
                    var s = o("PolarisQueryPreloaderCache").subscribe(r, function() {
                        var o = (function() {
                            var o = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                                var n = t.$9(r, a);
                                if (m(l, n), !n) {
                                    i();
                                    var o = t.$11(a);
                                    o.status === "LOADING" && (yield o.promise)
                                }
                                e()
                            });
                            return function() {
                                return o.apply(this, arguments)
                            }
                        })();
                        o(), s()
                    })
                }),
                u = {
                    promise: s,
                    status: "LOADING"
                };
            this.$2.set(a, u)
        }, a.$9 = function(t, n) {
            var e = o("PolarisQueryPreloaderCache").getPreloadedQuery(t);
            o("PolarisQueryPreloaderCache").removePreloadedQuery(t);
            var a = this.$2;
            if (e != null) try {
                var i = e.result,
                    l = i.response,
                    s = i.status_code;
                if (s === 200) a.set(n, {
                    response: JSON.parse(l),
                    status: "SUCCESS"
                });
                else {
                    var u = r("err")(s + " response when fetching preloaded query " + e.request.url);
                    if (r("justknobx")._("887")) throw u;
                    a.set(n, {
                        error: u,
                        status: "ERROR"
                    })
                }
                return !0
            } catch (t) {
                var c = r("getErrorSafe")(t);
                r("FBLogger")("ig_web", "PolarisQueryCache").catching(c).mustfix("Error with preloaded query: %s", e.request.url)
            }
            return !1
        }, a.getGetQuery = function(t) {
            return this.$11(t)
        }, a.getPostQuery = function(t) {
            return this.$11(t)
        }, a.$11 = function(t) {
            var e = this.$2.get(t);
            if (e == null) throw r("err")("Query %s not found", t.query[0]);
            return e
        }, a.hasQuery = function(t) {
            return this.$2.has(t)
        }, a.retain = function(t) {
            var e, n = this;
            if (!this.$2.has(t)) throw r("err")("Query %s not found", t.query[0]);
            var o = this.$4++,
                a = (e = this.$3.get(t)) != null ? e : new Set;
            return a.add(o), this.$3.has(t) || this.$3.set(t, a),
                function() {
                    var e;
                    (e = n.$3.get(t)) == null || e.delete(o), n.dispose(t)
                }
        }, a.dispose = function(t) {
            var e, n;
            ((e = (n = this.$3.get(t)) == null ? void 0 : n.size) != null ? e : 0) === 0 && (this.$3.delete(t), this.$2.delete(t))
        }, t
    })();
    l.default = p
}), 98)
__d("WADynamicRouterAsync", ["Promise", "WALogger", "err"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = {
            sentinel: "RESPONSE_NAMESPACE"
        },
        c = {
            sentinel: "NOT_HANDLED"
        },
        d = (function() {
            function t() {
                var e = this;
                this.$2 = (s || (s = n("Promise"))).resolve(), this.$3 = new Map, this.$5 = 0, this.$6 = null, this.$7 = null, this.$8 = null, this.fireAndForget = function(t, n, r, o) {
                    o === void 0 && (o = !1), e.$4 == null || e.$4(t, n, r), e.$10(t, n, r, null, o)
                }, this.sendAndReceive = function(t, r, o, a) {
                    return a === void 0 && (a = !1), e.$4 == null || e.$4(t, r, o), new(s || (s = n("Promise")))(function(n, i) {
                        var l = null;
                        e.$10(t, r, o, function(t) {
                            try {
                                var r = _(t);
                                r ? l = r.call(t, function(t) {
                                    e.$10(u, "", t, n, a)
                                }, function(t) {
                                    e.$10(u, "", t, i, !1)
                                }) : e.$10(u, "", t, n, a)
                            } catch (t) {
                                e.$10(u, "", t, i, !1)
                            }
                        }, a)
                    })
                }, this.$9 = function() {
                    var t = e.$7;
                    if (t) {
                        for (var n = e.$3, r; t && !(r = m(n, t));) e.$7 = t = t.nextRoute;
                        if (!(!t || !r)) {
                            var o = e.$11(r, t),
                                a = !0;
                            if (o !== c) {
                                var i = t.prevRoute,
                                    l = t.nextRoute;
                                e.$7 === t && (e.$7 = l), i ? i.nextRoute = l : e.$6 = l, l ? l.prevRoute = i : (a = !1, e.$8 = i)
                            }
                            return a && e.$2.then(e.$9).finally(function() {}), o
                        }
                    }
                }
            }
            var a = t.prototype;
            return a.setAckPayload = function(t) {
                this.$1 = t
            }, a.getAckPayoad = function() {
                return this.$1
            }, a.hasHandlerForNamespace = function(t) {
                return this.$3.has(t)
            }, a.getHandledNamespaces = function() {
                return Array.from(this.$3.keys())
            }, a.setOnRouteCalled = function(t) {
                this.$4 = t
            }, a.setNamespaceHandler = function(t, n) {
                var e = this.$3,
                    r = e.get(t);
                if (r !== n && (++this.$5, e.set(t, n), !r)) {
                    var o = this.$6;
                    o && (this.$7 || this.$2.then(this.$9).finally(function() {}), this.$7 = o)
                }
            }, a.setHandlers = function(n, a) {
                function t(t, i, l) {
                    if (a[t] == null) throw o("WALogger").ERROR(e || (e = babelHelpers.taggedTemplateLiteralLoose(["", " is not defined for ", ""])), t, n), r("err")(t + " is not defined for " + n);
                    var s = a[t](i);
                    l && l(s)
                }
                this.setNamespaceHandler(n, t)
            }, a.$10 = function(t, n, r, o, a) {
                var e = this.$8,
                    i = {
                        namespace: t,
                        route: n,
                        arg: r,
                        resolver: o,
                        prevRoute: e,
                        nextRoute: null,
                        silentLog: a
                    };
                this.$8 = i;
                var l = !0;
                e ? (e.nextRoute = i, l = !this.$7) : this.$6 = i, l && m(this.$3, i) && (this.$7 = i, this.$2.then(this.$9).finally(function() {}))
            }, a.$11 = function(t, o) {
                var e = o.route,
                    a = o.arg,
                    i = o.resolver,
                    l = o.silentLog,
                    u = this.$5,
                    d = null,
                    m = null;
                try {
                    d = t(e, a, i, l)
                } catch (e) {
                    m = (s || (s = n("Promise"))).reject(e)
                }
                if (d === c)
                    if (u === this.$5) m = (s || (s = n("Promise"))).reject(r("err")("DynamicRouter: NOT_HANDLED can only be used when updating handlers"));
                    else return c;
                if (i) {
                    m && i(m);
                    return
                } else return m
            }, t
        })();

    function m(e, t) {
        var n = t.namespace;
        return n === u ? p : e.get(n)
    }

    function p(e, t, n) {
        n(t)
    }

    function _(e) {
        if (e != null && (typeof e == "object" || typeof e == "function")) {
            var t = e.then;
            return typeof t == "function" ? t : null
        }
        return null
    }
    l.NOT_HANDLED = c, l.DynamicRouter = d
}), 98)
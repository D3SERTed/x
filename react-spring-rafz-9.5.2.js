__d("react-spring-rafz-9.5.2", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {},
        l = {
            exports: e
        };

    function s() {
        Object.defineProperty(e, "__esModule", {
            value: !0
        });
        var t = y(),
            n = function(n) {
                return p(n, t)
            },
            r = y();
        n.write = function(e) {
            return p(e, r)
        };
        var o = y();
        n.onStart = function(e) {
            return p(e, o)
        };
        var a = y();
        n.onFrame = function(e) {
            return p(e, a)
        };
        var i = y();
        n.onFinish = function(e) {
            return p(e, i)
        };
        var l = [];
        n.setTimeout = function(e, t) {
            var r = n.now() + t,
                o = function() {
                    var e = l.findIndex(function(e) {
                        return e.cancel == o
                    });
                    ~e && l.splice(e, 1), d -= ~e ? 1 : 0
                },
                a = {
                    time: r,
                    handler: e,
                    cancel: o
                };
            return l.splice(s(r), 0, a), d += 1, _(), a
        };
        var s = function(t) {
            return ~(~l.findIndex(function(e) {
                return e.time > t
            }) || ~l.length)
        };
        n.cancel = function(e) {
            o.delete(e), a.delete(e), i.delete(e), t.delete(e), r.delete(e)
        }, n.sync = function(e) {
            m = !0, n.batchedUpdates(e), m = !1
        }, n.throttle = function(e) {
            var t;

            function r() {
                try {
                    e.apply(void 0, t)
                } finally {
                    t = null
                }
            }

            function a() {
                for (var e = arguments.length, o = new Array(e), a = 0; a < e; a++) o[a] = arguments[a];
                t = o, n.onStart(r)
            }
            return a.handler = e, a.cancel = function() {
                o.delete(r), t = null
            }, a
        };
        var u = typeof window != "undefined" ? window.requestAnimationFrame : function() {};
        n.use = function(e) {
            return u = e
        }, n.now = typeof performance != "undefined" ? function() {
            return performance.now()
        } : Date.now, n.batchedUpdates = function(e) {
            return e()
        }, n.catch = console.error, n.frameLoop = "always", n.advance = function() {
            n.frameLoop !== "demand" || h()
        };
        var c = -1,
            d = 0,
            m = !1;

        function p(e, t) {
            m ? (t.delete(e), e(0)) : (t.add(e), _())
        }

        function _() {
            c < 0 && (c = 0, n.frameLoop !== "demand" && u(g))
        }

        function f() {
            c = -1
        }

        function g() {
            ~c && (u(g), n.batchedUpdates(h))
        }

        function h() {
            var e = c;
            c = n.now();
            var u = s(c);
            if (u && (C(l.splice(0, u), function(e) {
                    return e.handler()
                }), d -= u), !d) {
                f();
                return
            }
            o.flush(), t.flush(e ? Math.min(64, c - e) : 16.667), a.flush(), r.flush(), i.flush()
        }

        function y() {
            var e = new Set,
                t = e;
            return {
                add: function(r) {
                    d += t == e && !e.has(r) ? 1 : 0, e.add(r)
                },
                delete: function(r) {
                    return d -= t == e && e.has(r) ? 1 : 0, e.delete(r)
                },
                flush: function(r) {
                    t.size && (e = new Set, d -= t.size, C(t, function(t) {
                        return t(r) && e.add(t)
                    }), d += e.size, t = e)
                }
            }
        }

        function C(e, t) {
            e.forEach(function(e) {
                try {
                    t(e)
                } catch (e) {
                    n.catch(e)
                }
            })
        }
        var b = {
            count: function() {
                return d
            },
            isRunning: function() {
                return c >= 0
            },
            clear: function() {
                c = -1, l = [], o = y(), t = y(), a = y(), r = y(), i = y(), d = 0
            }
        };
        e.__raf = b, e.raf = n
    }
    var u = !1;

    function c() {
        return u || (u = !0, s()), l.exports
    }
    var d = {},
        m = {
            exports: d
        };

    function p() {
        m.exports = c()
    }
    var _ = !1;

    function f() {
        return _ || (_ = !0, p()), m.exports
    }

    function g(e) {
        switch (e) {
            case void 0:
                return f()
        }
    }
    a.exports = g
}), null)
__d("react-spring-core-9.5.2", ["Promise", "asyncToGeneratorRuntime", "react-0.0.0", "react-spring-animated-9.5.2", "react-spring-shared-9.5.2", "react-spring-types-9.5.2"], (function(t, n, r, o, a, i) {
    "use strict";
    var e;

    function l(e) {
        return e && typeof e == "object" && "default" in e ? e.default : e
    }
    var s = l(n("react-spring-shared-9.5.2")),
        u = l(n("react-0.0.0")),
        c = l(n("react-spring-animated-9.5.2")),
        d = l(n("react-spring-types-9.5.2")),
        m = {},
        p = {
            exports: m
        };

    function _() {
        Object.defineProperty(m, "__esModule", {
            value: !0
        });
        var t = s(),
            r = u(),
            o = c(),
            a = d("/animated"),
            i = d("/interpolation");

        function l(e) {
            if (e && e.__esModule) return e;
            var t = Object.create(null);
            return e && Object.keys(e).forEach(function(n) {
                if (n !== "default") {
                    var r = Object.getOwnPropertyDescriptor(e, n);
                    Object.defineProperty(t, n, r.get ? r : {
                        enumerable: !0,
                        get: function() {
                            return e[n]
                        }
                    })
                }
            }), t.default = e, Object.freeze(t)
        }
        var p = l(r);

        function _() {
            return _ = Object.assign || function(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = arguments[t];
                    for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
                }
                return e
            }, _.apply(this, arguments)
        }

        function f(e) {
            for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
            return t.is.fun(e) ? e.apply(void 0, r) : e
        }
        var g = function(n, r) {
                return n === !0 || !!(r && n && (t.is.fun(n) ? n(r) : t.toArray(n).includes(r)))
            },
            h = function(n, r) {
                return t.is.obj(n) ? r && n[r] : n
            },
            y = function(t, n) {
                return t.default === !0 ? t[n] : t.default ? t.default[n] : void 0
            },
            C = function(t) {
                return t
            },
            b = function(n, r) {
                r === void 0 && (r = C);
                var e = v;
                n.default && n.default !== !0 && (n = n.default, e = Object.keys(n));
                var o = {};
                for (var a of e) {
                    var i = r(n[a], a);
                    t.is.und(i) || (o[a] = i)
                }
                return o
            },
            v = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"],
            S = {
                config: 1,
                from: 1,
                to: 1,
                ref: 1,
                loop: 1,
                reset: 1,
                pause: 1,
                cancel: 1,
                reverse: 1,
                immediate: 1,
                default: 1,
                delay: 1,
                onProps: 1,
                onStart: 1,
                onChange: 1,
                onPause: 1,
                onResume: 1,
                onRest: 1,
                onResolve: 1,
                items: 1,
                trail: 1,
                sort: 1,
                expires: 1,
                initial: 1,
                enter: 1,
                update: 1,
                leave: 1,
                children: 1,
                onDestroyed: 1,
                keys: 1,
                callId: 1,
                parentId: 1
            };

        function R(e) {
            var n = {},
                r = 0;
            if (t.eachProp(e, function(e, t) {
                    S[t] || (n[t] = e, r++)
                }), r) return n
        }

        function L(e) {
            var n = R(e);
            if (n) {
                var r = {
                    to: n
                };
                return t.eachProp(e, function(e, t) {
                    return t in n || (r[t] = e)
                }), r
            }
            return _({}, e)
        }

        function E(e) {
            return e = t.getFluidValue(e), t.is.arr(e) ? e.map(E) : t.isAnimatedString(e) ? t.Globals.createStringInterpolator({
                range: [0, 1],
                output: [e, e]
            })(1) : e
        }

        function k(e) {
            for (var t in e) return !0;
            return !1
        }

        function I(e) {
            return t.is.fun(e) || t.is.arr(e) && t.is.obj(e[0])
        }

        function T(e, t) {
            var n;
            (n = e.ref) == null || n.delete(e), t == null || t.delete(e)
        }

        function D(e, t) {
            if (t && e.ref !== t) {
                var n;
                (n = e.ref) == null || n.delete(e), t.add(e), e.ref = t
            }
        }

        function x(r, o, a) {
            a === void 0 && (a = 1e3), t.useIsomorphicLayoutEffect(function() {
                if (o) {
                    var i = 0;
                    t.each(r, function(e, n) {
                        var r = e.current;
                        if (r.length) {
                            var l = a * o[n];
                            isNaN(l) ? l = i : i = l, t.each(r, function(e) {
                                t.each(e.queue, function(e) {
                                    var t = e.delay;
                                    e.delay = function(e) {
                                        return l + f(t || 0, e)
                                    }
                                })
                            }), e.start()
                        }
                    })
                } else {
                    var l = (e || (e = n("Promise"))).resolve();
                    t.each(r, function(r) {
                        var o = r.current;
                        if (o.length) {
                            var a = o.map(function(e) {
                                var t = e.queue;
                                return e.queue = [], t
                            });
                            l = l.then(function() {
                                return t.each(o, function(e, n) {
                                    return t.each(a[n] || [], function(t) {
                                        return e.queue.push(t)
                                    })
                                }), (e || (e = n("Promise"))).all(r.start())
                            })
                        }
                    })
                }
            })
        }
        var $ = {
                default: {
                    tension: 170,
                    friction: 26
                },
                gentle: {
                    tension: 120,
                    friction: 14
                },
                wobbly: {
                    tension: 180,
                    friction: 12
                },
                stiff: {
                    tension: 210,
                    friction: 20
                },
                slow: {
                    tension: 280,
                    friction: 60
                },
                molasses: {
                    tension: 280,
                    friction: 120
                }
            },
            P = 1.70158,
            N = P * 1.525,
            M = P + 1,
            w = 2 * Math.PI / 3,
            A = 2 * Math.PI / 4.5,
            F = function(t) {
                var e = 7.5625,
                    n = 2.75;
                return t < 1 / n ? e * t * t : t < 2 / n ? e * (t -= 1.5 / n) * t + .75 : t < 2.5 / n ? e * (t -= 2.25 / n) * t + .9375 : e * (t -= 2.625 / n) * t + .984375
            },
            O = {
                linear: function(t) {
                    return t
                },
                easeInQuad: function(t) {
                    return t * t
                },
                easeOutQuad: function(t) {
                    return 1 - (1 - t) * (1 - t)
                },
                easeInOutQuad: function(t) {
                    return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
                },
                easeInCubic: function(t) {
                    return t * t * t
                },
                easeOutCubic: function(t) {
                    return 1 - Math.pow(1 - t, 3)
                },
                easeInOutCubic: function(t) {
                    return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
                },
                easeInQuart: function(t) {
                    return t * t * t * t
                },
                easeOutQuart: function(t) {
                    return 1 - Math.pow(1 - t, 4)
                },
                easeInOutQuart: function(t) {
                    return t < .5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2
                },
                easeInQuint: function(t) {
                    return t * t * t * t * t
                },
                easeOutQuint: function(t) {
                    return 1 - Math.pow(1 - t, 5)
                },
                easeInOutQuint: function(t) {
                    return t < .5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2
                },
                easeInSine: function(t) {
                    return 1 - Math.cos(t * Math.PI / 2)
                },
                easeOutSine: function(t) {
                    return Math.sin(t * Math.PI / 2)
                },
                easeInOutSine: function(t) {
                    return -(Math.cos(Math.PI * t) - 1) / 2
                },
                easeInExpo: function(t) {
                    return t === 0 ? 0 : Math.pow(2, 10 * t - 10)
                },
                easeOutExpo: function(t) {
                    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
                },
                easeInOutExpo: function(t) {
                    return t === 0 ? 0 : t === 1 ? 1 : t < .5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2
                },
                easeInCirc: function(t) {
                    return 1 - Math.sqrt(1 - Math.pow(t, 2))
                },
                easeOutCirc: function(t) {
                    return Math.sqrt(1 - Math.pow(t - 1, 2))
                },
                easeInOutCirc: function(t) {
                    return t < .5 ? (1 - Math.sqrt(1 - Math.pow(2 * t, 2))) / 2 : (Math.sqrt(1 - Math.pow(-2 * t + 2, 2)) + 1) / 2
                },
                easeInBack: function(t) {
                    return M * t * t * t - P * t * t
                },
                easeOutBack: function(t) {
                    return 1 + M * Math.pow(t - 1, 3) + P * Math.pow(t - 1, 2)
                },
                easeInOutBack: function(t) {
                    return t < .5 ? Math.pow(2 * t, 2) * ((N + 1) * 2 * t - N) / 2 : (Math.pow(2 * t - 2, 2) * ((N + 1) * (t * 2 - 2) + N) + 2) / 2
                },
                easeInElastic: function(t) {
                    return t === 0 ? 0 : t === 1 ? 1 : -Math.pow(2, 10 * t - 10) * Math.sin((t * 10 - 10.75) * w)
                },
                easeOutElastic: function(t) {
                    return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * w) + 1
                },
                easeInOutElastic: function(t) {
                    return t === 0 ? 0 : t === 1 ? 1 : t < .5 ? -(Math.pow(2, 20 * t - 10) * Math.sin((20 * t - 11.125) * A)) / 2 : Math.pow(2, -20 * t + 10) * Math.sin((20 * t - 11.125) * A) / 2 + 1
                },
                easeInBounce: function(t) {
                    return 1 - F(1 - t)
                },
                easeOutBounce: F,
                easeInOutBounce: function(t) {
                    return t < .5 ? (1 - F(1 - 2 * t)) / 2 : (1 + F(2 * t - 1)) / 2
                }
            },
            B = _({}, $.default, {
                mass: 1,
                damping: 1,
                easing: O.linear,
                clamp: !1
            }),
            W = function() {
                this.tension = void 0, this.friction = void 0, this.frequency = void 0, this.damping = void 0, this.mass = void 0, this.velocity = 0, this.restVelocity = void 0, this.precision = void 0, this.progress = void 0, this.duration = void 0, this.easing = void 0, this.clamp = void 0, this.bounce = void 0, this.decay = void 0, this.round = void 0, Object.assign(this, B)
            };

        function q(e, n, r) {
            r && (r = _({}, r), U(r, n), n = _({}, r, n)), U(e, n), Object.assign(e, n);
            for (var o in B) e[o] == null && (e[o] = B[o]);
            var a = e.mass,
                i = e.frequency,
                l = e.damping;
            return t.is.und(i) || (i < .01 && (i = .01), l < 0 && (l = 0), e.tension = Math.pow(2 * Math.PI / i, 2) * a, e.friction = 4 * Math.PI * l * a / i), e
        }

        function U(e, n) {
            if (!t.is.und(n.decay)) e.duration = void 0;
            else {
                var r = !t.is.und(n.tension) || !t.is.und(n.friction);
                (r || !t.is.und(n.frequency) || !t.is.und(n.damping) || !t.is.und(n.mass)) && (e.duration = void 0, e.decay = void 0), r && (e.frequency = void 0)
            }
        }
        var V = [],
            H = function() {
                this.changed = !1, this.values = V, this.toValues = null, this.fromValues = V, this.to = void 0, this.from = void 0, this.config = new W, this.immediate = !1
            };

        function G(r, o) {
            var a = o.key,
                i = o.props,
                l = o.defaultProps,
                s = o.state,
                u = o.actions;
            return new(e || (e = n("Promise")))(function(e, n) {
                var o, c, d, m = g((o = i.cancel) != null ? o : l == null ? void 0 : l.cancel, a);
                if (m) C();
                else {
                    t.is.und(i.pause) || (s.paused = g(i.pause, a));
                    var p = l == null ? void 0 : l.pause;
                    p !== !0 && (p = s.paused || g(p, a)), c = f(i.delay || 0, a), p ? (s.resumeQueue.add(y), u.pause()) : (u.resume(), y())
                }

                function h() {
                    s.resumeQueue.add(y), s.timeouts.delete(d), d.cancel(), c = d.time - t.raf.now()
                }

                function y() {
                    c > 0 && !t.Globals.skipAnimation ? (s.delayed = !0, d = t.raf.setTimeout(C, c), s.pauseQueue.add(h), s.timeouts.add(d)) : C()
                }

                function C() {
                    s.delayed && (s.delayed = !1), s.pauseQueue.delete(h), s.timeouts.delete(d), r <= (s.cancelId || 0) && (m = !0);
                    try {
                        u.start(_({}, i, {
                            callId: r,
                            cancel: m
                        }), e)
                    } catch (e) {
                        n(e)
                    }
                }
            })
        }
        var z = function(t, n) {
                return n.length == 1 ? n[0] : n.some(function(e) {
                    return e.cancelled
                }) ? Q(t.get()) : n.every(function(e) {
                    return e.noop
                }) ? j(t.get()) : K(t.get(), n.every(function(e) {
                    return e.finished
                }))
            },
            j = function(t) {
                return {
                    value: t,
                    noop: !0,
                    finished: !0,
                    cancelled: !1
                }
            },
            K = function(t, n, r) {
                return r === void 0 && (r = !1), {
                    value: t,
                    finished: n,
                    cancelled: r
                }
            },
            Q = function(t) {
                return {
                    value: t,
                    cancelled: !0,
                    finished: !1
                }
            };

        function X(r, o, a, i) {
            var l = o.callId,
                s = o.parentId,
                u = o.onRest,
                c = a.asyncTo,
                d = a.promise;
            return !s && r === c && !o.reset ? d : a.promise = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                a.asyncId = l, a.asyncTo = r;
                var m = b(o, function(e, t) {
                        return t === "onRest" ? void 0 : e
                    }),
                    p, f, g = new(e || (e = n("Promise")))(function(e, t) {
                        return p = e, f = t
                    }),
                    h = function(t) {
                        var e = l <= (a.cancelId || 0) && Q(i) || l !== a.asyncId && K(i, !1);
                        if (e) throw t.result = e, f(t), t
                    },
                    y = function(o, s) {
                        var r = new J,
                            u = new Z;
                        return n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                            if (t.Globals.skipAnimation) throw Y(a), u.result = K(i, !1), f(u), u;
                            h(r);
                            var c = t.is.obj(o) ? _({}, o) : _({}, s, {
                                to: o
                            });
                            c.parentId = l, t.eachProp(m, function(e, n) {
                                t.is.und(c[n]) && (c[n] = e)
                            });
                            var d = yield i.start(c);
                            return h(r), a.paused && (yield new(e || (e = n("Promise")))(function(e) {
                                a.resumeQueue.add(e)
                            })), d
                        })()
                    },
                    C;
                if (t.Globals.skipAnimation) return Y(a), K(i, !1);
                try {
                    var v;
                    t.is.arr(r) ? v = (function() {
                        var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                            for (var t of e) yield y(t)
                        });
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    })()(r) : v = (e || (e = n("Promise"))).resolve(r(y, i.stop.bind(i))), yield(e || (e = n("Promise"))).all([v.then(p), g]), C = K(i.get(), !0, !1)
                } catch (e) {
                    if (e instanceof J) C = e.result;
                    else if (e instanceof Z) C = e.result;
                    else throw e
                } finally {
                    l == a.asyncId && (a.asyncId = s, a.asyncTo = s ? c : void 0, a.promise = s ? d : void 0)
                }
                return t.is.fun(u) && t.raf.batchedUpdates(function() {
                    u(C, i, i.item)
                }), C
            })()
        }

        function Y(e, n) {
            t.flush(e.timeouts, function(e) {
                return e.cancel()
            }), e.pauseQueue.clear(), e.resumeQueue.clear(), e.asyncId = e.asyncTo = e.promise = void 0, n && (e.cancelId = n)
        }
        var J = (function(e) {
                function t() {
                    var t;
                    return t = e.call(this, "An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.") || this, t.result = void 0, t
                }
                return babelHelpers.inheritsLoose(t, e), t
            })(babelHelpers.wrapNativeSuper(Error)),
            Z = (function(e) {
                function t() {
                    var t;
                    return t = e.call(this, "SkipAnimationSignal") || this, t.result = void 0, t
                }
                return babelHelpers.inheritsLoose(t, e), t
            })(babelHelpers.wrapNativeSuper(Error)),
            ee = function(t) {
                return t instanceof ne
            },
            te = 1,
            ne = (function(e) {
                function n() {
                    for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                    return t = e.call.apply(e, [this].concat(r)) || this, t.id = te++, t.key = void 0, t.priority_INTERNAL = 0, t
                }
                babelHelpers.inheritsLoose(n, e);
                var r = n.prototype;
                return r.get = function() {
                    var e = o.getAnimated(this);
                    return e && e.getValue()
                }, r.to = function() {
                    for (var e = arguments.length, n = new Array(e), r = 0; r < e; r++) n[r] = arguments[r];
                    return t.Globals.to(this, n)
                }, r.interpolate = function() {
                    t.deprecateInterpolate();
                    for (var e = arguments.length, n = new Array(e), r = 0; r < e; r++) n[r] = arguments[r];
                    return t.Globals.to(this, n)
                }, r.toJSON = function() {
                    return this.get()
                }, r.observerAdded = function(t) {
                    t == 1 && this.attach_INTERNAL()
                }, r.observerRemoved = function(t) {
                    t == 0 && this.detach_INTERNAL()
                }, r.attach_INTERNAL = function() {}, r.detach_INTERNAL = function() {}, r.onChange_INTERNAL = function(n, r) {
                    r === void 0 && (r = !1), t.callFluidObservers(this, {
                        type: "change",
                        parent: this,
                        value: n,
                        idle: r
                    })
                }, r.onPriorityChange_INTERNAL = function(n) {
                    this.idle || t.frameLoop.sort(this), t.callFluidObservers(this, {
                        type: "priority",
                        parent: this,
                        priority: n
                    })
                }, babelHelpers.createClass(n, [{
                    key: "priority",
                    get: function() {
                        return this.priority_INTERNAL
                    },
                    set: function(t) {
                        this.priority_INTERNAL != t && (this.priority_INTERNAL = t, this.onPriorityChange_INTERNAL(t))
                    }
                }])
            })(t.FluidValue),
            re = Symbol.for("SpringPhase"),
            oe = 1,
            ae = 2,
            ie = 4,
            le = function(t) {
                return (t[re] & oe) > 0
            },
            se = function(t) {
                return (t[re] & ae) > 0
            },
            ue = function(t) {
                return (t[re] & ie) > 0
            },
            ce = function(t, n) {
                return n ? t[re] |= ae | oe : t[re] &= ~ae
            },
            de = function(t, n) {
                return n ? t[re] |= ie : t[re] &= ~ie
            },
            me = (function(r) {
                function a(e, n) {
                    var o;
                    if (o = r.call(this) || this, o.key = void 0, o.animation = new H, o.queue = void 0, o.defaultProps = {}, o.state_INTERNAL = {
                            paused: !1,
                            delayed: !1,
                            pauseQueue: new Set,
                            resumeQueue: new Set,
                            timeouts: new Set
                        }, o.pendingCalls_INTERNAL = new Set, o.lastCallId_INTERNAL = 0, o.lastToId_INTERNAL = 0, o.memoizedDuration_INTERNAL = 0, !t.is.und(e) || !t.is.und(n)) {
                        var a = t.is.obj(e) ? _({}, e) : _({}, n, {
                            from: e
                        });
                        t.is.und(a.default) && (a.default = !0), o.start(a)
                    }
                    return o
                }
                babelHelpers.inheritsLoose(a, r);
                var i = a.prototype;
                return i.advance = function(n) {
                    var e = this,
                        r = !0,
                        a = !1,
                        i = this.animation,
                        l = i.config,
                        s = i.toValues,
                        u = o.getPayload(i.to);
                    !u && t.hasFluidValue(i.to) && (s = t.toArray(t.getFluidValue(i.to))), i.values.forEach(function(c, d) {
                        if (!c.done) {
                            var m = c.constructor == o.AnimatedString ? 1 : u ? u[d].lastPosition : s[d],
                                p = i.immediate,
                                _ = m;
                            if (!p) {
                                if (_ = c.lastPosition, l.tension <= 0) {
                                    c.done = !0;
                                    return
                                }
                                var f = c.elapsedTime += n,
                                    g = i.fromValues[d],
                                    h = c.v0 != null ? c.v0 : c.v0 = t.is.arr(l.velocity) ? l.velocity[d] : l.velocity,
                                    y;
                                if (t.is.und(l.duration))
                                    if (l.decay) {
                                        var b = l.decay === !0 ? .998 : l.decay,
                                            v = Math.exp(-(1 - b) * f);
                                        _ = g + h / (1 - b) * (1 - v), p = Math.abs(c.lastPosition - _) < .1, y = h * v
                                    } else {
                                        y = c.lastVelocity == null ? h : c.lastVelocity;
                                        for (var S = l.precision || (g == m ? .005 : Math.min(1, Math.abs(m - g) * .001)), R = l.restVelocity || S / 10, L = l.clamp ? 0 : l.bounce, E = !t.is.und(L), k = g == m ? c.v0 > 0 : g < m, I, T = !1, D = 1, x = Math.ceil(n / D), $ = 0; $ < x && (I = Math.abs(y) > R, !(!I && (p = Math.abs(m - _) <= S, p))); ++$) {
                                            E && (T = _ == m || _ > m == k, T && (y = -y * L, _ = m));
                                            var P = -l.tension * 1e-6 * (_ - m),
                                                N = -l.friction * .001 * y,
                                                M = (P + N) / l.mass;
                                            y = y + M * D, _ = _ + y * D
                                        }
                                    }
                                else {
                                    var C = 1;
                                    l.duration > 0 && (e.memoizedDuration_INTERNAL !== l.duration && (e.memoizedDuration_INTERNAL = l.duration, c.durationProgress > 0 && (c.elapsedTime = l.duration * c.durationProgress, f = c.elapsedTime += n)), C = (l.progress || 0) + f / e.memoizedDuration_INTERNAL, C = C > 1 ? 1 : C < 0 ? 0 : C, c.durationProgress = C), _ = g + l.easing(C) * (m - g), y = (_ - c.lastPosition) / n, p = C == 1
                                }
                                c.lastVelocity = y, Number.isNaN(_) && (p = !0)
                            }
                            u && !u[d].done && (p = !1), p ? c.done = !0 : r = !1, c.setValue(_, l.round) && (a = !0)
                        }
                    });
                    var c = o.getAnimated(this),
                        d = c.getValue();
                    if (r) {
                        var m = t.getFluidValue(i.to);
                        (d !== m || a) && !l.decay ? (c.setValue(m), this.onChange_INTERNAL(m)) : a && l.decay && this.onChange_INTERNAL(d), this.stop_INTERNAL()
                    } else a && this.onChange_INTERNAL(d)
                }, i.set = function(n) {
                    var e = this;
                    return t.raf.batchedUpdates(function() {
                        e.stop_INTERNAL(), e.focus_INTERNAL(n), e.set_INTERNAL(n)
                    }), this
                }, i.pause = function() {
                    this.update_INTERNAL({
                        pause: !0
                    })
                }, i.resume = function() {
                    this.update_INTERNAL({
                        pause: !1
                    })
                }, i.finish = function() {
                    var e = this;
                    if (se(this)) {
                        var n = this.animation,
                            r = n.to,
                            o = n.config;
                        t.raf.batchedUpdates(function() {
                            e.onStart_INTERNAL(), o.decay || e.set_INTERNAL(r, !1), e.stop_INTERNAL()
                        })
                    }
                    return this
                }, i.update = function(t) {
                    var e = this.queue || (this.queue = []);
                    return e.push(t), this
                }, i.start = function(o, a) {
                    var r = this,
                        i;
                    return t.is.und(o) ? (i = this.queue || [], this.queue = []) : i = [t.is.obj(o) ? o : _({}, a, {
                        to: o
                    })], (e || (e = n("Promise"))).all(i.map(function(e) {
                        var t = r.update_INTERNAL(e);
                        return t
                    })).then(function(e) {
                        return z(r, e)
                    })
                }, i.stop = function(n) {
                    var e = this,
                        r = this.animation.to;
                    return this.focus_INTERNAL(this.get()), Y(this.state_INTERNAL, n && this.lastCallId_INTERNAL), t.raf.batchedUpdates(function() {
                        return e.stop_INTERNAL(r, n)
                    }), this
                }, i.reset = function() {
                    this.update_INTERNAL({
                        reset: !0
                    })
                }, i.eventObserved = function(t) {
                    t.type == "change" ? this.start_INTERNAL() : t.type == "priority" && (this.priority = t.priority + 1)
                }, i.prepareNode_INTERNAL = function(n) {
                    var e = this.key || "",
                        r = n.to,
                        a = n.from;
                    r = t.is.obj(r) ? r[e] : r, (r == null || I(r)) && (r = void 0), a = t.is.obj(a) ? a[e] : a, a == null && (a = void 0);
                    var i = {
                        to: r,
                        from: a
                    };
                    if (!le(this)) {
                        if (n.reverse) {
                            var l = [a, r];
                            r = l[0], a = l[1]
                        }
                        a = t.getFluidValue(a), t.is.und(a) ? o.getAnimated(this) || this.set_INTERNAL(r) : this.set_INTERNAL(a)
                    }
                    return i
                }, i.update_INTERNAL = function(n, r) {
                    var e = this,
                        o = _({}, n),
                        a = this.key,
                        i = this.defaultProps;
                    o.default && Object.assign(i, b(o, function(e, t) {
                        return /^on/.test(t) ? h(e, a) : e
                    })), Ce(this, o, "onProps"), be(this, "onProps", o, this);
                    var l = this.prepareNode_INTERNAL(o);
                    if (Object.isFrozen(this)) throw Error("Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?");
                    var s = this.state_INTERNAL;
                    return G(++this.lastCallId_INTERNAL, {
                        key: a,
                        props: o,
                        defaultProps: i,
                        state: s,
                        actions: {
                            pause: function() {
                                ue(e) || (de(e, !0), t.flushCalls(s.pauseQueue), be(e, "onPause", K(e, pe(e, e.animation.to)), e))
                            },
                            resume: function() {
                                ue(e) && (de(e, !1), se(e) && e.resume_INTERNAL(), t.flushCalls(s.resumeQueue), be(e, "onResume", K(e, pe(e, e.animation.to)), e))
                            },
                            start: this.merge_INTERNAL.bind(this, l)
                        }
                    }).then(function(t) {
                        if (o.loop && t.finished && !(r && t.noop)) {
                            var n = _e(o);
                            if (n) return e.update_INTERNAL(n, !0)
                        }
                        return t
                    })
                }, i.merge_INTERNAL = function(n, r, a) {
                    var e = this;
                    if (r.cancel) return this.stop(!0), a(Q(this));
                    var i = !t.is.und(n.to),
                        l = !t.is.und(n.from);
                    if (i || l)
                        if (r.callId > this.lastToId_INTERNAL) this.lastToId_INTERNAL = r.callId;
                        else return a(Q(this));
                    var s = this.key,
                        u = this.defaultProps,
                        c = this.animation,
                        d = c.to,
                        m = c.from,
                        p = n.to,
                        _ = p === void 0 ? d : p,
                        h = n.from,
                        y = h === void 0 ? m : h;
                    if (l && !i && (!r.default || t.is.und(_)) && (_ = y), r.reverse) {
                        var C = [y, _];
                        _ = C[0], y = C[1]
                    }
                    var b = !t.isEqual(y, m);
                    b && (c.from = y), y = t.getFluidValue(y);
                    var v = !t.isEqual(_, d);
                    v && this.focus_INTERNAL(_);
                    var S = I(r.to),
                        R = c.config,
                        L = R.decay,
                        k = R.velocity;
                    (i || l) && (R.velocity = 0), r.config && !S && q(R, f(r.config, s), r.config !== u.config ? f(u.config, s) : void 0);
                    var T = o.getAnimated(this);
                    if (!T || t.is.und(_)) return a(K(this, !0));
                    var D = t.is.und(r.reset) ? l && !r.default : !t.is.und(y) && g(r.reset, s),
                        x = D ? y : this.get(),
                        $ = E(_),
                        P = t.is.num($) || t.is.arr($) || t.isAnimatedString($),
                        N = !S && (!P || g(u.immediate || r.immediate, s));
                    if (v) {
                        var M = o.getAnimatedType(_);
                        if (M !== T.constructor)
                            if (N) T = this.set_INTERNAL($);
                            else throw Error("Cannot animate between " + T.constructor.name + " and " + M.name + ', as the "to" prop suggests')
                    }
                    var w = T.constructor,
                        A = t.hasFluidValue(_),
                        F = !1;
                    if (!A) {
                        var O = D || !le(this) && b;
                        (v || O) && (F = t.isEqual(E(x), $), A = !F), (!t.isEqual(c.immediate, N) && !N || !t.isEqual(R.decay, L) || !t.isEqual(R.velocity, k)) && (A = !0)
                    }
                    if (F && se(this) && (c.changed && !D ? A = !0 : A || this.stop_INTERNAL(d)), !S && ((A || t.hasFluidValue(d)) && (c.values = T.getPayload(), c.toValues = t.hasFluidValue(_) ? null : w == o.AnimatedString ? [1] : t.toArray($)), c.immediate != N && (c.immediate = N, !N && !D && this.set_INTERNAL(d)), A)) {
                        var B = c.onRest;
                        t.each(ye, function(t) {
                            return Ce(e, r, t)
                        });
                        var W = K(this, pe(this, d));
                        t.flushCalls(this.pendingCalls_INTERNAL, W), this.pendingCalls_INTERNAL.add(a), c.changed && t.raf.batchedUpdates(function() {
                            c.changed = !D, B == null || B(W, e), D ? f(u.onRest, W) : c.onStart == null || c.onStart(W, e)
                        })
                    }
                    D && this.set_INTERNAL(x), S ? a(X(r.to, r, this.state_INTERNAL, this)) : A ? this.start_INTERNAL() : se(this) && !v ? this.pendingCalls_INTERNAL.add(a) : a(j(x))
                }, i.focus_INTERNAL = function(n) {
                    var e = this.animation;
                    n !== e.to && (t.getFluidObservers(this) && this.detach_INTERNAL(), e.to = n, t.getFluidObservers(this) && this.attach_INTERNAL())
                }, i.attach_INTERNAL = function() {
                    var e = 0,
                        n = this.animation.to;
                    t.hasFluidValue(n) && (t.addFluidObserver(n, this), ee(n) && (e = n.priority + 1)), this.priority = e
                }, i.detach_INTERNAL = function() {
                    var e = this.animation.to;
                    t.hasFluidValue(e) && t.removeFluidObserver(e, this)
                }, i.set_INTERNAL = function(n, r) {
                    var e = this;
                    r === void 0 && (r = !0);
                    var a = t.getFluidValue(n);
                    if (!t.is.und(a)) {
                        var i = o.getAnimated(this);
                        if (!i || !t.isEqual(a, i.getValue())) {
                            var l = o.getAnimatedType(a);
                            !i || i.constructor != l ? o.setAnimated(this, l.create(a)) : i.setValue(a), i && t.raf.batchedUpdates(function() {
                                e.onChange_INTERNAL(a, r)
                            })
                        }
                    }
                    return o.getAnimated(this)
                }, i.onStart_INTERNAL = function() {
                    var e = this.animation;
                    e.changed || (e.changed = !0, be(this, "onStart", K(this, pe(this, e.to)), this))
                }, i.onChange_INTERNAL = function(t, n) {
                    n || (this.onStart_INTERNAL(), f(this.animation.onChange, t, this)), f(this.defaultProps.onChange, t, this), r.prototype.onChange_INTERNAL.call(this, t, n)
                }, i.start_INTERNAL = function() {
                    var e = this.animation;
                    o.getAnimated(this).reset(t.getFluidValue(e.to)), e.immediate || (e.fromValues = e.values.map(function(e) {
                        return e.lastPosition
                    })), se(this) || (ce(this, !0), ue(this) || this.resume_INTERNAL())
                }, i.resume_INTERNAL = function() {
                    t.Globals.skipAnimation ? this.finish() : t.frameLoop.start(this)
                }, i.stop_INTERNAL = function(n, r) {
                    if (se(this)) {
                        ce(this, !1);
                        var e = this.animation;
                        t.each(e.values, function(e) {
                            e.done = !0
                        }), e.toValues && (e.onChange = e.onPause = e.onResume = void 0), t.callFluidObservers(this, {
                            type: "idle",
                            parent: this
                        });
                        var o = r ? Q(this.get()) : K(this.get(), pe(this, n != null ? n : e.to));
                        t.flushCalls(this.pendingCalls_INTERNAL, o), e.changed && (e.changed = !1, be(this, "onRest", o, this))
                    }
                }, babelHelpers.createClass(a, [{
                    key: "idle",
                    get: function() {
                        return !(se(this) || this.state_INTERNAL.asyncTo) || ue(this)
                    }
                }, {
                    key: "goal",
                    get: function() {
                        return t.getFluidValue(this.animation.to)
                    }
                }, {
                    key: "velocity",
                    get: function() {
                        var e = o.getAnimated(this);
                        return e instanceof o.AnimatedValue ? e.lastVelocity || 0 : e.getPayload().map(function(e) {
                            return e.lastVelocity || 0
                        })
                    }
                }, {
                    key: "hasAnimated",
                    get: function() {
                        return le(this)
                    }
                }, {
                    key: "isAnimating",
                    get: function() {
                        return se(this)
                    }
                }, {
                    key: "isPaused",
                    get: function() {
                        return ue(this)
                    }
                }, {
                    key: "isDelayed",
                    get: function() {
                        return this.state_INTERNAL.delayed
                    }
                }])
            })(ne);

        function pe(e, n) {
            var r = E(n),
                o = E(e.get());
            return t.isEqual(o, r)
        }

        function _e(e, t, n) {
            t === void 0 && (t = e.loop), n === void 0 && (n = e.to);
            var r = f(t);
            if (r) {
                var o = r !== !0 && L(r),
                    a = (o || e).reverse,
                    i = !o || o.reset;
                return fe(_({}, e, {
                    loop: t,
                    default: !1,
                    pause: void 0,
                    to: !a || I(n) ? n : void 0,
                    from: i ? e.from : void 0,
                    reset: i
                }, o))
            }
        }

        function fe(e) {
            var n = e = L(e),
                r = n.to,
                o = n.from,
                a = new Set;
            return t.is.obj(r) && he(r, a), t.is.obj(o) && he(o, a), e.keys = a.size ? Array.from(a) : null, e
        }

        function ge(e) {
            var n = fe(e);
            return t.is.und(n.default) && (n.default = b(n)), n
        }

        function he(e, n) {
            t.eachProp(e, function(e, t) {
                return e != null && n.add(t)
            })
        }
        var ye = ["onStart", "onRest", "onChange", "onPause", "onResume"];

        function Ce(e, t, n) {
            e.animation[n] = t[n] !== y(t, n) ? h(t[n], e.key) : void 0
        }

        function be(e, t) {
            for (var n, r, o, a, i, l, s = arguments.length, u = new Array(s > 2 ? s - 2 : 0), c = 2; c < s; c++) u[c - 2] = arguments[c];
            (o = (a = e.animation)[t]) == null || (n = o).call.apply(n, [a].concat(u)), (i = (l = e.defaultProps)[t]) == null || (r = i).call.apply(r, [l].concat(u))
        }
        var ve = ["onStart", "onChange", "onRest"],
            Se = 1,
            Re = (function() {
                function e(e, t) {
                    this.id = Se++, this.springs = {}, this.queue = [], this.ref = void 0, this.flush_INTERNAL = void 0, this.initialProps_INTERNAL = void 0, this.lastAsyncId_INTERNAL = 0, this.active_INTERNAL = new Set, this.changed_INTERNAL = new Set, this.started_INTERNAL = !1, this.item_INTERNAL = void 0, this.state_INTERNAL = {
                        paused: !1,
                        pauseQueue: new Set,
                        resumeQueue: new Set,
                        timeouts: new Set
                    }, this.events_INTERNAL = {
                        onStart: new Map,
                        onChange: new Map,
                        onRest: new Map
                    }, this.onFrame_INTERNAL = this.onFrame_INTERNAL.bind(this), t && (this.flush_INTERNAL = t), e && this.start(_({
                        default: !0
                    }, e))
                }
                var n = e.prototype;
                return n.get = function() {
                    var e = {};
                    return this.each(function(t, n) {
                        return e[n] = t.get()
                    }), e
                }, n.set = function(n) {
                    for (var e in n) {
                        var r = n[e];
                        t.is.und(r) || this.springs[e].set(r)
                    }
                }, n.update = function(t) {
                    return t && this.queue.push(fe(t)), this
                }, n.start = function(n) {
                    var e = this.queue;
                    return n ? e = t.toArray(n).map(fe) : this.queue = [], this.flush_INTERNAL ? this.flush_INTERNAL(this, e) : ($e(this, e), Le(this, e))
                }, n.stop = function(n, r) {
                    if (n !== !!n && (r = n), r) {
                        var e = this.springs;
                        t.each(t.toArray(r), function(t) {
                            return e[t].stop(!!n)
                        })
                    } else Y(this.state_INTERNAL, this.lastAsyncId_INTERNAL), this.each(function(e) {
                        return e.stop(!!n)
                    });
                    return this
                }, n.pause = function(n) {
                    if (t.is.und(n)) this.start({
                        pause: !0
                    });
                    else {
                        var e = this.springs;
                        t.each(t.toArray(n), function(t) {
                            return e[t].pause()
                        })
                    }
                    return this
                }, n.resume = function(n) {
                    if (t.is.und(n)) this.start({
                        pause: !1
                    });
                    else {
                        var e = this.springs;
                        t.each(t.toArray(n), function(t) {
                            return e[t].resume()
                        })
                    }
                    return this
                }, n.each = function(n) {
                    t.eachProp(this.springs, n)
                }, n.onFrame_INTERNAL = function() {
                    var e = this,
                        n = this.events_INTERNAL,
                        r = n.onStart,
                        o = n.onChange,
                        a = n.onRest,
                        i = this.active_INTERNAL.size > 0,
                        l = this.changed_INTERNAL.size > 0;
                    (i && !this.started_INTERNAL || l && !this.started_INTERNAL) && (this.started_INTERNAL = !0, t.flush(r, function(t) {
                        var n = t[0],
                            r = t[1];
                        r.value = e.get(), n(r, e, e.item_INTERNAL)
                    }));
                    var s = !i && this.started_INTERNAL,
                        u = l || s && a.size ? this.get() : null;
                    l && o.size && t.flush(o, function(t) {
                        var n = t[0],
                            r = t[1];
                        r.value = u, n(r, e, e.item_INTERNAL)
                    }), s && (this.started_INTERNAL = !1, t.flush(a, function(t) {
                        var n = t[0],
                            r = t[1];
                        r.value = u, n(r, e, e.item_INTERNAL)
                    }))
                }, n.eventObserved = function(n) {
                    if (n.type == "change") this.changed_INTERNAL.add(n.parent), n.idle || this.active_INTERNAL.add(n.parent);
                    else if (n.type == "idle") this.active_INTERNAL.delete(n.parent);
                    else return;
                    t.raf.onFrame(this.onFrame_INTERNAL)
                }, babelHelpers.createClass(e, [{
                    key: "idle",
                    get: function() {
                        return !this.state_INTERNAL.asyncTo && Object.values(this.springs).every(function(e) {
                            return e.idle && !e.isDelayed && !e.isPaused
                        })
                    }
                }, {
                    key: "item",
                    get: function() {
                        return this.item_INTERNAL
                    },
                    set: function(t) {
                        this.item_INTERNAL = t
                    }
                }])
            })();

        function Le(t, r) {
            return (e || (e = n("Promise"))).all(r.map(function(e) {
                return Ee(t, e)
            })).then(function(e) {
                return z(t, e)
            })
        }

        function Ee(e, t, n) {
            return ke.apply(this, arguments)
        }

        function ke() {
            return ke = n("asyncToGeneratorRuntime").asyncToGenerator(function*(r, o, a) {
                var i = o.keys,
                    l = o.to,
                    s = o.from,
                    u = o.loop,
                    c = o.onRest,
                    d = o.onResolve,
                    m = t.is.obj(o.default) && o.default;
                u && (o.loop = !1), l === !1 && (o.to = null), s === !1 && (o.from = null);
                var p = t.is.arr(l) || t.is.fun(l) ? l : void 0;
                p ? (o.to = void 0, o.onRest = void 0, m && (m.onRest = void 0)) : t.each(ve, function(e) {
                    var n = o[e];
                    if (t.is.fun(n)) {
                        var a = r.events_INTERNAL[e];
                        o[e] = function(e) {
                            var t = e.finished,
                                r = e.cancelled,
                                o = a.get(n);
                            o ? (t || (o.finished = !1), r && (o.cancelled = !0)) : a.set(n, {
                                value: null,
                                finished: t || !1,
                                cancelled: r || !1
                            })
                        }, m && (m[e] = o[e])
                    }
                });
                var _ = r.state_INTERNAL;
                o.pause === !_.paused ? (_.paused = o.pause, t.flushCalls(o.pause ? _.pauseQueue : _.resumeQueue)) : _.paused && (o.pause = !0);
                var f = (i || Object.keys(r.springs)).map(function(e) {
                        return r.springs[e].start(o)
                    }),
                    g = o.cancel === !0 || y(o, "cancel") === !0;
                (p || g && _.asyncId) && f.push(G(++r.lastAsyncId_INTERNAL, {
                    props: o,
                    state: _,
                    actions: {
                        pause: t.noop,
                        resume: t.noop,
                        start: function(t, n) {
                            g ? (Y(_, r.lastAsyncId_INTERNAL), n(Q(r))) : (t.onRest = c, n(X(p, t, _, r)))
                        }
                    }
                })), _.paused && (yield new(e || (e = n("Promise")))(function(e) {
                    _.resumeQueue.add(e)
                }));
                var h = z(r, yield(e || (e = n("Promise"))).all(f));
                if (u && h.finished && !(a && h.noop)) {
                    var C = _e(o, u, l);
                    if (C) return $e(r, [C]), Ee(r, C, !0)
                }
                return d && t.raf.batchedUpdates(function() {
                    return d(h, r, r.item)
                }), h
            }), ke.apply(this, arguments)
        }

        function Ie(e, n) {
            var r = _({}, e.springs);
            return n && t.each(t.toArray(n), function(e) {
                t.is.und(e.keys) && (e = fe(e)), t.is.obj(e.to) || (e = _({}, e, {
                    to: void 0
                })), xe(r, e, function(e) {
                    return De(e)
                })
            }), Te(e, r), r
        }

        function Te(e, n) {
            t.eachProp(n, function(n, r) {
                e.springs[r] || (e.springs[r] = n, t.addFluidObserver(n, e))
            })
        }

        function De(e, n) {
            var r = new me;
            return r.key = e, n && t.addFluidObserver(r, n), r
        }

        function xe(e, n, r) {
            n.keys && t.each(n.keys, function(t) {
                var o = e[t] || (e[t] = r(t));
                o.prepareNode_INTERNAL(n)
            })
        }

        function $e(e, n) {
            t.each(n, function(t) {
                xe(e.springs, t, function(t) {
                    return De(t, e)
                })
            })
        }

        function Pe(e, t) {
            if (e == null) return {};
            var n = {},
                r = Object.keys(e),
                o, a;
            for (a = 0; a < r.length; a++) o = r[a], !(t.indexOf(o) >= 0) && (n[o] = e[o]);
            return n
        }
        var Ne = ["children"],
            Me = function(n) {
                var e = n.children,
                    o = Pe(n, Ne),
                    a = r.useContext(we),
                    i = o.pause || !!a.pause,
                    l = o.immediate || !!a.immediate;
                o = t.useMemoOne(function() {
                    return {
                        pause: i,
                        immediate: l
                    }
                }, [i, l]);
                var s = we.Provider;
                return p.createElement(s, {
                    value: o
                }, e)
            },
            we = Ae(Me, {});
        Me.Provider = we.Provider, Me.Consumer = we.Consumer;

        function Ae(e, t) {
            return Object.assign(e, p.createContext(t)), e.Provider.context_INTERNAL = e, e.Consumer.context_INTERNAL = e, e
        }
        var Fe = function() {
            var e = [],
                n = function(o) {
                    t.deprecateDirectCall();
                    var n = [];
                    return t.each(e, function(e, a) {
                        if (t.is.und(o)) n.push(e.start());
                        else {
                            var i = r(o, e, a);
                            i && n.push(e.start(i))
                        }
                    }), n
                };
            n.current = e, n.add = function(t) {
                e.includes(t) || e.push(t)
            }, n.delete = function(t) {
                var n = e.indexOf(t);
                ~n && e.splice(n, 1)
            }, n.pause = function() {
                var n = arguments;
                return t.each(e, function(e) {
                    return e.pause.apply(e, n)
                }), this
            }, n.resume = function() {
                var n = arguments;
                return t.each(e, function(e) {
                    return e.resume.apply(e, n)
                }), this
            }, n.set = function(n) {
                t.each(e, function(e) {
                    return e.set(n)
                })
            }, n.start = function(n) {
                var r = this,
                    o = [];
                return t.each(e, function(e, a) {
                    if (t.is.und(n)) o.push(e.start());
                    else {
                        var i = r.getProps_INTERNAL(n, e, a);
                        i && o.push(e.start(i))
                    }
                }), o
            }, n.stop = function() {
                var n = arguments;
                return t.each(e, function(e) {
                    return e.stop.apply(e, n)
                }), this
            }, n.update = function(n) {
                var r = this;
                return t.each(e, function(e, t) {
                    return e.update(r.getProps_INTERNAL(n, e, t))
                }), this
            };
            var r = function(n, r, o) {
                return t.is.fun(n) ? n(o, r) : n
            };
            return n.getProps_INTERNAL = r, n
        };

        function Oe(o, a, i) {
            var l = arguments,
                s = t.is.fun(a) && a;
            s && !i && (i = []);
            var u = r.useMemo(function() {
                    return s || l.length == 3 ? Fe() : void 0
                }, []),
                c = r.useRef(0),
                d = t.useForceUpdate(),
                m = r.useMemo(function() {
                    return {
                        ctrls: [],
                        queue: [],
                        flush: function(r, o) {
                            var t = Ie(r, o),
                                a = c.current > 0 && !m.queue.length && !Object.keys(t).some(function(e) {
                                    return !r.springs[e]
                                });
                            return a ? Le(r, o) : new(e || (e = n("Promise")))(function(e) {
                                Te(r, t), m.queue.push(function() {
                                    e(Le(r, o))
                                }), d()
                            })
                        }
                    }
                }, []),
                p = r.useRef([].concat(m.ctrls)),
                f = [],
                g = t.usePrev(o) || 0;
            r.useMemo(function() {
                t.each(p.current.slice(o, g), function(e) {
                    T(e, u), e.stop(!0)
                }), p.current.length = o, h(g, o)
            }, [o]), r.useMemo(function() {
                h(0, Math.min(g, o))
            }, i);

            function h(e, t) {
                for (var n = e; n < t; n++) {
                    var r = p.current[n] || (p.current[n] = new Re(null, m.flush)),
                        o = s ? s(n, r) : a[n];
                    o && (f[n] = ge(o))
                }
            }
            var y = p.current.map(function(e, t) {
                    return Ie(e, f[t])
                }),
                C = r.useContext(Me),
                b = t.usePrev(C),
                v = C !== b && k(C);
            t.useIsomorphicLayoutEffect(function() {
                c.current++, m.ctrls = p.current;
                var e = m.queue;
                e.length && (m.queue = [], t.each(e, function(e) {
                    return e()
                })), t.each(p.current, function(e, t) {
                    u == null || u.add(e), v && e.start({
                        default: C
                    });
                    var n = f[t];
                    n && (D(e, n.ref), e.ref ? e.queue.push(n) : e.start(n))
                })
            }), t.useOnce(function() {
                return function() {
                    t.each(m.ctrls, function(e) {
                        return e.stop(!0)
                    })
                }
            });
            var S = y.map(function(e) {
                return _({}, e)
            });
            return u ? [S, u] : S
        }

        function Be(e, n) {
            var r = t.is.fun(e),
                o = Oe(1, r ? e : [e], r ? n || [] : n),
                a = o[0],
                i = a[0],
                l = o[1];
            return r || arguments.length == 2 ? [i, l] : i
        }
        var We = function() {
                return Fe()
            },
            qe = function() {
                return r.useState(We)[0]
            };

        function Ue(e, n, r) {
            var o, a = t.is.fun(n) && n;
            a && !r && (r = []);
            var i = !0,
                l = void 0,
                s = Oe(e, function(e, t) {
                    var r = a ? a(e, t) : n;
                    return l = r.ref, i = i && r.reverse, r
                }, r || [{}]),
                u = (o = l) != null ? o : s[1];
            return t.useIsomorphicLayoutEffect(function() {
                t.each(u.current, function(e, t) {
                    var n = u.current[t + (i ? 1 : -1)];
                    n ? e.start({
                        to: n.springs
                    }) : e.start()
                })
            }, r), a || arguments.length == 3 ? (u.getProps_INTERNAL = function(e, n, r) {
                var o = t.is.fun(e) ? e(r, n) : e;
                if (o) {
                    var a = u.current[r + (o.reverse ? 1 : -1)];
                    return a && (o.to = a.springs), o
                }
            }, s) : (u.start = function(e) {
                var n = [];
                return t.each(u.current, function(r, o) {
                    var a = t.is.fun(e) ? e(o, r) : e,
                        l = u.current[o + (i ? 1 : -1)];
                    l ? n.push(r.start(_({}, a, {
                        to: l.springs
                    }))) : n.push(r.start(_({}, a)))
                }), n
            }, s[0])
        }
        var Ve;
        (function(e) {
            e.MOUNT = "mount", e.ENTER = "enter", e.UPDATE = "update", e.LEAVE = "leave"
        })(Ve || (Ve = {}));

        function He(e, n, o) {
            var a = arguments,
                i = t.is.fun(n) && n,
                l = i ? i() : n,
                s = l.reset,
                u = l.sort,
                c = l.trail,
                d = c === void 0 ? 0 : c,
                m = l.expires,
                g = m === void 0 ? !0 : m,
                h = l.exitBeforeEnter,
                y = h === void 0 ? !1 : h,
                C = l.onDestroyed,
                v = l.ref,
                S = l.config,
                R = r.useMemo(function() {
                    return i || a.length == 3 ? Fe() : void 0
                }, []),
                E = t.toArray(e),
                I = [],
                x = r.useRef(null),
                $ = s ? null : x.current;
            t.useIsomorphicLayoutEffect(function() {
                x.current = I
            }), t.useOnce(function() {
                return t.each(I, function(e) {
                        R == null || R.add(e.ctrl), e.ctrl.ref = R
                    }),
                    function() {
                        t.each(x.current, function(e) {
                            e.expired && clearTimeout(e.expirationId), T(e.ctrl, R), e.ctrl.stop(!0)
                        })
                    }
            });
            var P = ze(E, i ? i() : n, $),
                N = s && x.current || [];
            t.useIsomorphicLayoutEffect(function() {
                return t.each(N, function(e) {
                    var t = e.ctrl,
                        n = e.item,
                        r = e.key;
                    T(t, R), f(C, n, r)
                })
            });
            var M = [];
            if ($ && t.each($, function(e, t) {
                    e.expired ? (clearTimeout(e.expirationId), N.push(e)) : (t = M[t] = P.indexOf(e.key), ~t && (I[t] = e))
                }), t.each(E, function(e, t) {
                    I[t] || (I[t] = {
                        key: P[t],
                        item: e,
                        phase: Ve.MOUNT,
                        ctrl: new Re
                    }, I[t].ctrl.item = e)
                }), M.length) {
                var w = -1,
                    A = i ? i() : n,
                    F = A.leave;
                t.each(M, function(e, t) {
                    var n = $[t];
                    ~e ? (w = I.indexOf(n), I[w] = _({}, n, {
                        item: E[e]
                    })) : F && I.splice(++w, 0, n)
                })
            }
            t.is.fun(u) && I.sort(function(e, t) {
                return u(e.item, t.item)
            });
            var O = -d,
                B = t.useForceUpdate(),
                W = b(n),
                q = new Map,
                U = r.useRef(new Map),
                V = r.useRef(!1);
            t.each(I, function(e, r) {
                var o = e.key,
                    a = e.phase,
                    l = i ? i() : n,
                    s, u, c = f(l.delay || 0, o);
                if (a == Ve.MOUNT) s = l.enter, u = Ve.ENTER;
                else {
                    var m = P.indexOf(o) < 0;
                    if (a != Ve.LEAVE)
                        if (m) s = l.leave, u = Ve.LEAVE;
                        else if (s = l.update) u = Ve.UPDATE;
                    else return;
                    else if (!m) s = l.enter, u = Ve.ENTER;
                    else return
                }
                if (s = f(s, e.item, r), s = t.is.obj(s) ? L(s) : {
                        to: s
                    }, !s.config) {
                    var p = S || W.config;
                    s.config = f(p, e.item, r, u)
                }
                O += d;
                var h = _({}, W, {
                    delay: c + O,
                    ref: v,
                    immediate: l.immediate,
                    reset: !1
                }, s);
                if (u == Ve.ENTER && t.is.und(h.from)) {
                    var C = i ? i() : n,
                        b = t.is.und(C.initial) || $ ? C.from : C.initial;
                    h.from = f(b, e.item, r)
                }
                var R = h.onResolve;
                h.onResolve = function(e) {
                    f(R, e);
                    var t = x.current,
                        n = t.find(function(e) {
                            return e.key === o
                        });
                    if (n && !(e.cancelled && n.phase != Ve.UPDATE) && n.ctrl.idle) {
                        var r = t.every(function(e) {
                            return e.ctrl.idle
                        });
                        if (n.phase == Ve.LEAVE) {
                            var a = f(g, n.item);
                            if (a !== !1) {
                                var i = a === !0 ? 0 : a;
                                if (n.expired = !0, !r && i > 0) {
                                    i <= 2147483647 && (n.expirationId = setTimeout(B, i));
                                    return
                                }
                            }
                        }
                        r && t.some(function(e) {
                            return e.expired
                        }) && (U.current.delete(n), y && (V.current = !0), B())
                    }
                };
                var E = Ie(e.ctrl, h);
                u === Ve.LEAVE && y ? U.current.set(e, {
                    phase: u,
                    springs: E,
                    payload: h
                }) : q.set(e, {
                    phase: u,
                    springs: E,
                    payload: h
                })
            });
            var H = r.useContext(Me),
                G = t.usePrev(H),
                z = H !== G && k(H);
            t.useIsomorphicLayoutEffect(function() {
                z && t.each(I, function(e) {
                    e.ctrl.start({
                        default: H
                    })
                })
            }, [H]), t.each(q, function(e, t) {
                if (U.current.size) {
                    var n = I.findIndex(function(e) {
                        return e.key === t.key
                    });
                    I.splice(n, 1)
                }
            }), t.useIsomorphicLayoutEffect(function() {
                t.each(U.current.size ? U.current : q, function(e, t) {
                    var n = e.phase,
                        r = e.payload,
                        o = t.ctrl;
                    t.phase = n, R == null || R.add(o), z && n == Ve.ENTER && o.start({
                        default: H
                    }), r && (D(o, r.ref), (o.ref || R) && !V.current ? o.update(r) : (o.start(r), V.current && (V.current = !1)))
                })
            }, s ? void 0 : o);
            var j = function(n) {
                return p.createElement(p.Fragment, null, I.map(function(e, r) {
                    var o = q.get(e) || e.ctrl,
                        a = o.springs,
                        i = n(_({}, a), e.item, e, r);
                    return i && i.type ? p.createElement(i.type, _({}, i.props, {
                        key: t.is.str(e.key) || t.is.num(e.key) ? e.key : e.ctrl.id,
                        ref: i.ref
                    })) : i
                }))
            };
            return R ? [j, R] : j
        }
        var Ge = 1;

        function ze(e, n, r) {
            var o = n.key,
                a = n.keys,
                i = a === void 0 ? o : a;
            if (i === null) {
                var l = new Set;
                return e.map(function(e) {
                    var t = r && r.find(function(t) {
                        return t.item === e && t.phase !== Ve.LEAVE && !l.has(t)
                    });
                    return t ? (l.add(t), t.key) : Ge++
                })
            }
            return t.is.und(i) ? e : t.is.fun(i) ? e.map(i) : t.toArray(i)
        }
        var je = ["children"];

        function Ke(e) {
            var t = e.children,
                n = Pe(e, je);
            return t(Be(n))
        }
        var Qe = ["items", "children"];

        function Xe(e) {
            var n = e.items,
                r = e.children,
                o = Pe(e, Qe),
                a = Ue(n.length, o);
            return n.map(function(e, n) {
                var o = r(e, n);
                return t.is.fun(o) ? o(a[n]) : o
            })
        }
        var Ye = ["items", "children"];

        function Je(e) {
            var t = e.items,
                n = e.children,
                r = Pe(e, Ye);
            return He(t, r)(n)
        }
        var Ze = (function(e) {
            function n(n, r) {
                var a;
                a = e.call(this) || this, a.key = void 0, a.idle = !0, a.calc = void 0, a.active_INTERNAL = new Set, a.source = n, a.calc = t.createInterpolator.apply(t, r);
                var i = a.get_INTERNAL(),
                    l = o.getAnimatedType(i);
                return o.setAnimated(a, l.create(i)), a
            }
            babelHelpers.inheritsLoose(n, e);
            var r = n.prototype;
            return r.advance = function(n) {
                var e = this.get_INTERNAL(),
                    r = this.get();
                t.isEqual(e, r) || (o.getAnimated(this).setValue(e), this.onChange_INTERNAL(e, this.idle)), !this.idle && tt(this.active_INTERNAL) && nt(this)
            }, r.get_INTERNAL = function() {
                var e = t.is.arr(this.source) ? this.source.map(t.getFluidValue) : t.toArray(t.getFluidValue(this.source));
                return this.calc.apply(this, e)
            }, r.start_INTERNAL = function() {
                var e = this;
                this.idle && !tt(this.active_INTERNAL) && (this.idle = !1, t.each(o.getPayload(this), function(e) {
                    e.done = !1
                }), t.Globals.skipAnimation ? (t.raf.batchedUpdates(function() {
                    return e.advance()
                }), nt(this)) : t.frameLoop.start(this))
            }, r.attach_INTERNAL = function() {
                var e = this,
                    n = 1;
                t.each(t.toArray(this.source), function(r) {
                    t.hasFluidValue(r) && t.addFluidObserver(r, e), ee(r) && (r.idle || e.active_INTERNAL.add(r), n = Math.max(n, r.priority + 1))
                }), this.priority = n, this.start_INTERNAL()
            }, r.detach_INTERNAL = function() {
                var e = this;
                t.each(t.toArray(this.source), function(n) {
                    t.hasFluidValue(n) && t.removeFluidObserver(n, e)
                }), this.active_INTERNAL.clear(), nt(this)
            }, r.eventObserved = function(n) {
                n.type == "change" ? n.idle ? this.advance() : (this.active_INTERNAL.add(n.parent), this.start_INTERNAL()) : n.type == "idle" ? this.active_INTERNAL.delete(n.parent) : n.type == "priority" && (this.priority = t.toArray(this.source).reduce(function(e, t) {
                    return Math.max(e, (ee(t) ? t.priority : 0) + 1)
                }, 0))
            }, n
        })(ne);

        function et(e) {
            return e.idle !== !1
        }

        function tt(e) {
            return !e.size || Array.from(e).every(et)
        }

        function nt(e) {
            e.idle || (e.idle = !0, t.each(o.getPayload(e), function(e) {
                e.done = !0
            }), t.callFluidObservers(e, {
                type: "idle",
                parent: e
            }))
        }
        var rt = function(t) {
                for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++) n[r - 1] = arguments[r];
                return new Ze(t, n)
            },
            ot = function(n) {
                for (var e = arguments.length, r = new Array(e > 1 ? e - 1 : 0), o = 1; o < e; o++) r[o - 1] = arguments[o];
                return t.deprecateInterpolate(), new Ze(n, r)
            };
        t.Globals.assign({
            createStringInterpolator: t.createStringInterpolator,
            to: function(t, n) {
                return new Ze(t, n)
            }
        });
        var at = t.frameLoop.advance;
        Object.defineProperty(m, "Globals", {
            enumerable: !0,
            get: function() {
                return t.Globals
            }
        }), Object.defineProperty(m, "createInterpolator", {
            enumerable: !0,
            get: function() {
                return t.createInterpolator
            }
        }), Object.defineProperty(m, "useIsomorphicLayoutEffect", {
            enumerable: !0,
            get: function() {
                return t.useIsomorphicLayoutEffect
            }
        }), Object.defineProperty(m, "useReducedMotion", {
            enumerable: !0,
            get: function() {
                return t.useReducedMotion
            }
        }), m.BailSignal = J, m.Controller = Re, m.FrameValue = ne, m.Interpolation = Ze, m.Spring = Ke, m.SpringContext = Me, m.SpringRef = Fe, m.SpringValue = me, m.Trail = Xe, m.Transition = Je, m.config = $, m.easings = O, m.inferTo = L, m.interpolate = ot, m.to = rt, m.update = at, m.useChain = x, m.useSpring = Be, m.useSpringRef = qe, m.useSprings = Oe, m.useTrail = Ue, m.useTransition = He, Object.keys(a).forEach(function(e) {
            e !== "default" && !Object.prototype.hasOwnProperty.call(m, e) && Object.defineProperty(m, e, {
                enumerable: !0,
                get: function() {
                    return a[e]
                }
            })
        }), Object.keys(i).forEach(function(e) {
            e !== "default" && !Object.prototype.hasOwnProperty.call(m, e) && Object.defineProperty(m, e, {
                enumerable: !0,
                get: function() {
                    return i[e]
                }
            })
        })
    }
    var f = !1;

    function g() {
        return f || (f = !0, _()), p.exports
    }
    var h = {},
        y = {
            exports: h
        };

    function C() {
        y.exports = g()
    }
    var b = !1;

    function v() {
        return b || (b = !0, C()), y.exports
    }

    function S(e) {
        switch (e) {
            case void 0:
                return v()
        }
    }
    a.exports = S
}), null)
__d("immutable-4.0.0-rc.9", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {},
        l = {
            exports: e
        },
        s;

    function u() {
        (function(t, n) {
            typeof e == "object" && typeof l != "undefined" ? n(e) : typeof s == "function" && s.amd ? s(["exports"], n) : n(t.Immutable = {})
        })(this, function(e) {
            var t = "delete",
                n = 5,
                r = 1 << n,
                o = r - 1,
                a = {},
                i = {
                    value: !1
                },
                l = {
                    value: !1
                };

            function s(e) {
                return e.value = !1, e
            }

            function u(e) {
                e && (e.value = !0)
            }

            function c() {}

            function d(e) {
                return e.size === void 0 && (e.size = e.__iterate(p)), e.size
            }

            function m(e, t) {
                if (typeof t != "number") {
                    var n = t >>> 0;
                    if ("" + n !== t || n === 4294967295) return NaN;
                    t = n
                }
                return t < 0 ? d(e) + t : t
            }

            function p() {
                return !0
            }

            function _(e, t, n) {
                return (e === 0 && !y(e) || n !== void 0 && e <= -n) && (t === void 0 || n !== void 0 && t >= n)
            }

            function f(e, t) {
                return h(e, t, 0)
            }

            function g(e, t) {
                return h(e, t, t)
            }

            function h(e, t, n) {
                return e === void 0 ? n : y(e) ? t === 1 / 0 ? t : Math.max(0, t + e) | 0 : t === void 0 || t === e ? e : Math.min(t, e) | 0
            }

            function y(e) {
                return e < 0 || e === 0 && 1 / e === -1 / 0
            }

            function C(e) {
                return b(e) || E(e)
            }

            function b(e) {
                return !!(e && e[I])
            }

            function v(e) {
                return !!(e && e[T])
            }

            function S(e) {
                return !!(e && e[D])
            }

            function R(e) {
                return v(e) || S(e)
            }

            function L(e) {
                return !!(e && e[x])
            }

            function E(e) {
                return !!(e && e[$])
            }

            function k(e) {
                return !!(e && typeof e.equals == "function" && typeof e.hashCode == "function")
            }
            var I = "@@__IMMUTABLE_ITERABLE__@@",
                T = "@@__IMMUTABLE_KEYED__@@",
                D = "@@__IMMUTABLE_INDEXED__@@",
                x = "@@__IMMUTABLE_ORDERED__@@",
                $ = "@@__IMMUTABLE_RECORD__@@",
                P = function(t) {
                    return b(t) ? t : Y(t)
                },
                N = (function(e) {
                    function t(e) {
                        return v(e) ? e : J(e)
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t
                })(P),
                M = (function(e) {
                    function t(e) {
                        return S(e) ? e : Z(e)
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t
                })(P),
                w = (function(e) {
                    function t(e) {
                        return b(e) && !R(e) ? e : ee(e)
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t
                })(P);
            P.Keyed = N, P.Indexed = M, P.Set = w;
            var A = 0,
                F = 1,
                O = 2,
                B = typeof Symbol == "function" && (typeof Symbol == "function" ? Symbol.iterator : "@@iterator"),
                W = "@@iterator",
                q = B || W,
                U = function(t) {
                    this.next = t
                };
            U.prototype.toString = function() {
                return "[Iterator]"
            }, U.KEYS = A, U.VALUES = F, U.ENTRIES = O, U.prototype.inspect = U.prototype.toSource = function() {
                return this.toString()
            }, U.prototype[q] = function() {
                return this
            };

            function V(e, t, n, r) {
                var o = e === 0 ? t : e === 1 ? n : [t, n];
                return r ? r.value = o : r = {
                    value: o,
                    done: !1
                }, r
            }

            function H() {
                return {
                    value: void 0,
                    done: !0
                }
            }

            function G(e) {
                return !!K(e)
            }

            function z(e) {
                return e && typeof e.next == "function"
            }

            function j(e) {
                var t = K(e);
                return t && t.call(e)
            }

            function K(e) {
                var t = e && (B && e[B] || e[W]);
                if (typeof t == "function") return t
            }
            var Q = Object.prototype.hasOwnProperty;

            function X(e) {
                return e && typeof e.length == "number"
            }
            var Y = (function(e) {
                    function t(e) {
                        return e == null ? se() : C(e) ? e.toSeq() : de(e)
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.toSeq = function() {
                        return this
                    }, t.prototype.toString = function() {
                        return this.__toString("Seq {", "}")
                    }, t.prototype.cacheResult = function() {
                        return !this._cache && this.__iterateUncached && (this._cache = this.entrySeq().toArray(), this.size = this._cache.length), this
                    }, t.prototype.__iterate = function(t, n) {
                        var e = this,
                            r = this._cache;
                        if (r) {
                            for (var o = r.length, a = 0; a !== o;) {
                                var i = r[n ? o - ++a : a++];
                                if (t(i[1], i[0], e) === !1) break
                            }
                            return a
                        }
                        return this.__iterateUncached(t, n)
                    }, t.prototype.__iterator = function(t, n) {
                        var e = this._cache;
                        if (e) {
                            var r = e.length,
                                o = 0;
                            return new U(function() {
                                if (o === r) return H();
                                var a = e[n ? r - ++o : o++];
                                return V(t, a[0], a[1])
                            })
                        }
                        return this.__iteratorUncached(t, n)
                    }, t
                })(P),
                J = (function(e) {
                    function t(e) {
                        return e == null ? se().toKeyedSeq() : b(e) ? v(e) ? e.toSeq() : e.fromEntrySeq() : E(e) ? e.toSeq() : ue(e)
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.toKeyedSeq = function() {
                        return this
                    }, t
                })(Y),
                Z = (function(e) {
                    function t(e) {
                        return e == null ? se() : b(e) ? v(e) ? e.entrySeq() : e.toIndexedSeq() : E(e) ? e.toSeq().entrySeq() : ce(e)
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.of = function() {
                        return t(arguments)
                    }, t.prototype.toIndexedSeq = function() {
                        return this
                    }, t.prototype.toString = function() {
                        return this.__toString("Seq [", "]")
                    }, t
                })(Y),
                ee = (function(e) {
                    function t(e) {
                        return (b(e) && !R(e) ? e : Z(e)).toSetSeq()
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.of = function() {
                        return t(arguments)
                    }, t.prototype.toSetSeq = function() {
                        return this
                    }, t
                })(Y);
            Y.isSeq = ie, Y.Keyed = J, Y.Set = ee, Y.Indexed = Z;
            var te = "@@__IMMUTABLE_SEQ__@@";
            Y.prototype[te] = !0;
            var ne = (function(e) {
                    function t(e) {
                        this._array = e, this.size = e.length
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.get = function(t, n) {
                        return this.has(t) ? this._array[m(this, t)] : n
                    }, t.prototype.__iterate = function(t, n) {
                        for (var e = this, r = this._array, o = r.length, a = 0; a !== o;) {
                            var i = n ? o - ++a : a++;
                            if (t(r[i], i, e) === !1) break
                        }
                        return a
                    }, t.prototype.__iterator = function(t, n) {
                        var e = this._array,
                            r = e.length,
                            o = 0;
                        return new U(function() {
                            if (o === r) return H();
                            var a = n ? r - ++o : o++;
                            return V(t, a, e[a])
                        })
                    }, t
                })(Z),
                re = (function(e) {
                    function t(e) {
                        var t = Object.keys(e);
                        this._object = e, this._keys = t, this.size = t.length
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.get = function(t, n) {
                        return n !== void 0 && !this.has(t) ? n : this._object[t]
                    }, t.prototype.has = function(t) {
                        return Q.call(this._object, t)
                    }, t.prototype.__iterate = function(t, n) {
                        for (var e = this, r = this._object, o = this._keys, a = o.length, i = 0; i !== a;) {
                            var l = o[n ? a - ++i : i++];
                            if (t(r[l], l, e) === !1) break
                        }
                        return i
                    }, t.prototype.__iterator = function(t, n) {
                        var e = this._object,
                            r = this._keys,
                            o = r.length,
                            a = 0;
                        return new U(function() {
                            if (a === o) return H();
                            var i = r[n ? o - ++a : a++];
                            return V(t, i, e[i])
                        })
                    }, t
                })(J);
            re.prototype[x] = !0;
            var oe = (function(e) {
                    function t(e) {
                        this._collection = e, this.size = e.length || e.size
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.__iterateUncached = function(t, n) {
                        var e = this;
                        if (n) return this.cacheResult().__iterate(t, n);
                        var r = this._collection,
                            o = j(r),
                            a = 0;
                        if (z(o))
                            for (var i; !(i = o.next()).done && t(i.value, a++, e) !== !1;);
                        return a
                    }, t.prototype.__iteratorUncached = function(t, n) {
                        if (n) return this.cacheResult().__iterator(t, n);
                        var e = this._collection,
                            r = j(e);
                        if (!z(r)) return new U(H);
                        var o = 0;
                        return new U(function() {
                            var e = r.next();
                            return e.done ? e : V(t, o++, e.value)
                        })
                    }, t
                })(Z),
                ae = (function(e) {
                    function t(e) {
                        this._iterator = e, this._iteratorCache = []
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.__iterateUncached = function(t, n) {
                        var e = this;
                        if (n) return this.cacheResult().__iterate(t, n);
                        for (var r = this._iterator, o = this._iteratorCache, a = 0; a < o.length;)
                            if (t(o[a], a++, e) === !1) return a;
                        for (var i; !(i = r.next()).done;) {
                            var l = i.value;
                            if (o[a] = l, t(l, a++, e) === !1) break
                        }
                        return a
                    }, t.prototype.__iteratorUncached = function(t, n) {
                        if (n) return this.cacheResult().__iterator(t, n);
                        var e = this._iterator,
                            r = this._iteratorCache,
                            o = 0;
                        return new U(function() {
                            if (o >= r.length) {
                                var n = e.next();
                                if (n.done) return n;
                                r[o] = n.value
                            }
                            return V(t, o, r[o++])
                        })
                    }, t
                })(Z);

            function ie(e) {
                return !!(e && e[te])
            }
            var le;

            function se() {
                return le || (le = new ne([]))
            }

            function ue(e) {
                var t = Array.isArray(e) ? new ne(e) : z(e) ? new ae(e) : G(e) ? new oe(e) : void 0;
                if (t) return t.fromEntrySeq();
                if (typeof e == "object") return new re(e);
                throw new TypeError("Expected Array or collection object of [k, v] entries, or keyed object: " + e)
            }

            function ce(e) {
                var t = me(e);
                if (t) return t;
                throw new TypeError("Expected Array or collection object of values: " + e)
            }

            function de(e) {
                var t = me(e);
                if (t) return t;
                if (typeof e == "object") return new re(e);
                throw new TypeError("Expected Array or collection object of values, or keyed object: " + e)
            }

            function me(e) {
                return X(e) ? new ne(e) : z(e) ? new ae(e) : G(e) ? new oe(e) : void 0
            }

            function pe(e, t) {
                if (e === t || e !== e && t !== t) return !0;
                if (!e || !t) return !1;
                if (typeof e.valueOf == "function" && typeof t.valueOf == "function") {
                    if (e = e.valueOf(), t = t.valueOf(), e === t || e !== e && t !== t) return !0;
                    if (!e || !t) return !1
                }
                return !!(k(e) && k(t) && e.equals(t))
            }
            var _e = typeof Math.imul == "function" && Math.imul(4294967295, 2) === -2 ? Math.imul : function(t, n) {
                t |= 0, n |= 0;
                var e = t & 65535,
                    r = n & 65535;
                return e * r + ((t >>> 16) * r + e * (n >>> 16) << 16 >>> 0) | 0
            };

            function fe(e) {
                return e >>> 1 & 1073741824 | e & 3221225471
            }

            function ge(e) {
                if (e === !1 || e === null || e === void 0 || typeof e.valueOf == "function" && (e = e.valueOf(), e === !1 || e === null || e === void 0)) return 0;
                if (e === !0) return 1;
                var t = typeof e;
                if (t === "number") {
                    if (e !== e || e === 1 / 0) return 0;
                    var n = e | 0;
                    for (n !== e && (n ^= e * 4294967295); e > 4294967295;) e /= 4294967295, n ^= e;
                    return fe(n)
                }
                if (t === "string") return e.length > Ie ? he(e) : ye(e);
                if (typeof e.hashCode == "function") return fe(e.hashCode());
                if (t === "object") return Ce(e);
                if (typeof e.toString == "function") return ye(e.toString());
                throw new Error("Value type " + t + " cannot be hashed.")
            }

            function he(e) {
                var t = xe[e];
                return t === void 0 && (t = ye(e), De === Te && (De = 0, xe = {}), De++, xe[e] = t), t
            }

            function ye(e) {
                for (var t = 0, n = 0; n < e.length; n++) t = 31 * t + e.charCodeAt(n) | 0;
                return fe(t)
            }

            function Ce(e) {
                var t;
                if (Re && (t = Le.get(e), t !== void 0) || (t = e[ke], t !== void 0) || !ve && (t = e.propertyIsEnumerable && e.propertyIsEnumerable[ke], t !== void 0 || (t = Se(e), t !== void 0))) return t;
                if (t = ++Ee, Ee & 1073741824 && (Ee = 0), Re) Le.set(e, t);
                else {
                    if (be !== void 0 && be(e) === !1) throw new Error("Non-extensible objects are not allowed as keys.");
                    if (ve) Object.defineProperty(e, ke, {
                        enumerable: !1,
                        configurable: !1,
                        writable: !1,
                        value: t
                    });
                    else if (e.propertyIsEnumerable !== void 0 && e.propertyIsEnumerable === e.constructor.prototype.propertyIsEnumerable) e.propertyIsEnumerable = function() {
                        return this.constructor.prototype.propertyIsEnumerable.apply(this, arguments)
                    }, e.propertyIsEnumerable[ke] = t;
                    else if (e.nodeType !== void 0) e[ke] = t;
                    else throw new Error("Unable to set a non-enumerable property on object.")
                }
                return t
            }
            var be = Object.isExtensible,
                ve = (function() {
                    try {
                        return Object.defineProperty({}, "@", {}), !0
                    } catch (e) {
                        return !1
                    }
                })();

            function Se(e) {
                if (e && e.nodeType > 0) switch (e.nodeType) {
                    case 1:
                        return e.uniqueID;
                    case 9:
                        return e.documentElement && e.documentElement.uniqueID
                }
            }
            var Re = typeof WeakMap == "function",
                Le;
            Re && (Le = new WeakMap);
            var Ee = 0,
                ke = "__immutablehash__";
            typeof Symbol == "function" && (ke = Symbol(ke));
            var Ie = 16,
                Te = 255,
                De = 0,
                xe = {},
                $e = (function(e) {
                    function t(e, t) {
                        this._iter = e, this._useKeys = t, this.size = e.size
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.get = function(t, n) {
                        return this._iter.get(t, n)
                    }, t.prototype.has = function(t) {
                        return this._iter.has(t)
                    }, t.prototype.valueSeq = function() {
                        return this._iter.valueSeq()
                    }, t.prototype.reverse = function() {
                        var e = this,
                            t = Fe(this, !0);
                        return this._useKeys || (t.valueSeq = function() {
                            return e._iter.toSeq().reverse()
                        }), t
                    }, t.prototype.map = function(t, n) {
                        var e = this,
                            r = Ae(this, t, n);
                        return this._useKeys || (r.valueSeq = function() {
                            return e._iter.toSeq().map(t, n)
                        }), r
                    }, t.prototype.__iterate = function(t, n) {
                        var e = this;
                        return this._iter.__iterate(function(n, r) {
                            return t(n, r, e)
                        }, n)
                    }, t.prototype.__iterator = function(t, n) {
                        return this._iter.__iterator(t, n)
                    }, t
                })(J);
            $e.prototype[x] = !0;
            var Pe = (function(e) {
                    function t(e) {
                        this._iter = e, this.size = e.size
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.includes = function(t) {
                        return this._iter.includes(t)
                    }, t.prototype.__iterate = function(t, n) {
                        var e = this,
                            r = 0;
                        return n && d(this), this._iter.__iterate(function(o) {
                            return t(o, n ? e.size - ++r : r++, e)
                        }, n)
                    }, t.prototype.__iterator = function(t, n) {
                        var e = this,
                            r = this._iter.__iterator(F, n),
                            o = 0;
                        return n && d(this), new U(function() {
                            var a = r.next();
                            return a.done ? a : V(t, n ? e.size - ++o : o++, a.value, a)
                        })
                    }, t
                })(Z),
                Ne = (function(e) {
                    function t(e) {
                        this._iter = e, this.size = e.size
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.has = function(t) {
                        return this._iter.includes(t)
                    }, t.prototype.__iterate = function(t, n) {
                        var e = this;
                        return this._iter.__iterate(function(n) {
                            return t(n, n, e)
                        }, n)
                    }, t.prototype.__iterator = function(t, n) {
                        var e = this._iter.__iterator(F, n);
                        return new U(function() {
                            var n = e.next();
                            return n.done ? n : V(t, n.value, n.value, n)
                        })
                    }, t
                })(ee),
                Me = (function(e) {
                    function t(e) {
                        this._iter = e, this.size = e.size
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.entrySeq = function() {
                        return this._iter.toSeq()
                    }, t.prototype.__iterate = function(t, n) {
                        var e = this;
                        return this._iter.__iterate(function(n) {
                            if (n) {
                                Ze(n);
                                var r = b(n);
                                return t(r ? n.get(1) : n[1], r ? n.get(0) : n[0], e)
                            }
                        }, n)
                    }, t.prototype.__iterator = function(t, n) {
                        var e = this._iter.__iterator(F, n);
                        return new U(function() {
                            for (;;) {
                                var n = e.next();
                                if (n.done) return n;
                                var r = n.value;
                                if (r) {
                                    Ze(r);
                                    var o = b(r);
                                    return V(t, o ? r.get(0) : r[0], o ? r.get(1) : r[1], n)
                                }
                            }
                        })
                    }, t
                })(J);
            Pe.prototype.cacheResult = $e.prototype.cacheResult = Ne.prototype.cacheResult = Me.prototype.cacheResult = nt;

            function we(e) {
                var t = tt(e);
                return t._iter = e, t.size = e.size, t.flip = function() {
                    return e
                }, t.reverse = function() {
                    var t = e.reverse.apply(this);
                    return t.flip = function() {
                        return e.reverse()
                    }, t
                }, t.has = function(t) {
                    return e.includes(t)
                }, t.includes = function(t) {
                    return e.has(t)
                }, t.cacheResult = nt, t.__iterateUncached = function(t, n) {
                    var r = this;
                    return e.__iterate(function(e, n) {
                        return t(n, e, r) !== !1
                    }, n)
                }, t.__iteratorUncached = function(t, n) {
                    if (t === O) {
                        var r = e.__iterator(t, n);
                        return new U(function() {
                            var e = r.next();
                            if (!e.done) {
                                var t = e.value[0];
                                e.value[0] = e.value[1], e.value[1] = t
                            }
                            return e
                        })
                    }
                    return e.__iterator(t === F ? A : F, n)
                }, t
            }

            function Ae(e, t, n) {
                var r = tt(e);
                return r.size = e.size, r.has = function(t) {
                    return e.has(t)
                }, r.get = function(r, o) {
                    var i = e.get(r, a);
                    return i === a ? o : t.call(n, i, r, e)
                }, r.__iterateUncached = function(r, o) {
                    var a = this;
                    return e.__iterate(function(e, o, i) {
                        return r(t.call(n, e, o, i), o, a) !== !1
                    }, o)
                }, r.__iteratorUncached = function(r, o) {
                    var a = e.__iterator(O, o);
                    return new U(function() {
                        var o = a.next();
                        if (o.done) return o;
                        var i = o.value,
                            l = i[0];
                        return V(r, l, t.call(n, i[1], l, e), o)
                    })
                }, r
            }

            function Fe(e, t) {
                var n = this,
                    r = tt(e);
                return r._iter = e, r.size = e.size, r.reverse = function() {
                    return e
                }, e.flip && (r.flip = function() {
                    var t = we(e);
                    return t.reverse = function() {
                        return e.flip()
                    }, t
                }), r.get = function(n, r) {
                    return e.get(t ? n : -1 - n, r)
                }, r.has = function(n) {
                    return e.has(t ? n : -1 - n)
                }, r.includes = function(t) {
                    return e.includes(t)
                }, r.cacheResult = nt, r.__iterate = function(n, r) {
                    var o = this,
                        a = 0;
                    return r && d(e), e.__iterate(function(e, i) {
                        return n(e, t ? i : r ? o.size - ++a : a++, o)
                    }, !r)
                }, r.__iterator = function(r, o) {
                    var a = 0;
                    o && d(e);
                    var i = e.__iterator(O, !o);
                    return new U(function() {
                        var e = i.next();
                        if (e.done) return e;
                        var l = e.value;
                        return V(r, t ? l[0] : o ? n.size - ++a : a++, l[1], e)
                    })
                }, r
            }

            function Oe(e, t, n, r) {
                var o = tt(e);
                return r && (o.has = function(r) {
                    var o = e.get(r, a);
                    return o !== a && !!t.call(n, o, r, e)
                }, o.get = function(r, o) {
                    var i = e.get(r, a);
                    return i !== a && t.call(n, i, r, e) ? i : o
                }), o.__iterateUncached = function(o, a) {
                    var i = this,
                        l = 0;
                    return e.__iterate(function(e, a, s) {
                        if (t.call(n, e, a, s)) return l++, o(e, r ? a : l - 1, i)
                    }, a), l
                }, o.__iteratorUncached = function(o, a) {
                    var i = e.__iterator(O, a),
                        l = 0;
                    return new U(function() {
                        for (;;) {
                            var a = i.next();
                            if (a.done) return a;
                            var s = a.value,
                                u = s[0],
                                c = s[1];
                            if (t.call(n, c, u, e)) return V(o, r ? u : l++, c, a)
                        }
                    })
                }, o
            }

            function Be(e, t, n) {
                var r = Vt().asMutable();
                return e.__iterate(function(o, a) {
                    r.update(t.call(n, o, a, e), 0, function(e) {
                        return e + 1
                    })
                }), r.asImmutable()
            }

            function We(e, t, n) {
                var r = v(e),
                    o = (L(e) ? wn() : Vt()).asMutable();
                e.__iterate(function(a, i) {
                    o.update(t.call(n, a, i, e), function(e) {
                        return e = e || [], e.push(r ? [i, a] : a), e
                    })
                });
                var a = et(e);
                return o.map(function(t) {
                    return Je(e, a(t))
                })
            }

            function qe(e, t, n, r) {
                var o = e.size;
                if (_(t, n, o)) return e;
                var a = f(t, o),
                    i = g(n, o);
                if (a !== a || i !== i) return qe(e.toSeq().cacheResult(), t, n, r);
                var l = i - a,
                    s;
                l === l && (s = l < 0 ? 0 : l);
                var u = tt(e);
                return u.size = s === 0 ? s : e.size && s || void 0, !r && ie(e) && s >= 0 && (u.get = function(t, n) {
                    return t = m(this, t), t >= 0 && t < s ? e.get(t + a, n) : n
                }), u.__iterateUncached = function(t, n) {
                    var o = this;
                    if (s === 0) return 0;
                    if (n) return this.cacheResult().__iterate(t, n);
                    var i = 0,
                        l = !0,
                        u = 0;
                    return e.__iterate(function(e, n) {
                        if (!(l && (l = i++ < a))) return u++, t(e, r ? n : u - 1, o) !== !1 && u !== s
                    }), u
                }, u.__iteratorUncached = function(t, n) {
                    if (s !== 0 && n) return this.cacheResult().__iterator(t, n);
                    if (s === 0) return new U(H);
                    var o = e.__iterator(t, n),
                        i = 0,
                        l = 0;
                    return new U(function() {
                        for (; i++ < a;) o.next();
                        if (++l > s) return H();
                        var e = o.next();
                        return r || t === F || e.done ? e : t === A ? V(t, l - 1, void 0, e) : V(t, l - 1, e.value[1], e)
                    })
                }, u
            }

            function Ue(e, t, n) {
                var r = tt(e);
                return r.__iterateUncached = function(r, o) {
                    var a = this;
                    if (o) return this.cacheResult().__iterate(r, o);
                    var i = 0;
                    return e.__iterate(function(e, o, l) {
                        return t.call(n, e, o, l) && ++i && r(e, o, a)
                    }), i
                }, r.__iteratorUncached = function(r, o) {
                    var a = this;
                    if (o) return this.cacheResult().__iterator(r, o);
                    var i = e.__iterator(O, o),
                        l = !0;
                    return new U(function() {
                        if (!l) return H();
                        var e = i.next();
                        if (e.done) return e;
                        var o = e.value,
                            s = o[0],
                            u = o[1];
                        return t.call(n, u, s, a) ? r === O ? e : V(r, s, u, e) : (l = !1, H())
                    })
                }, r
            }

            function Ve(e, t, n, r) {
                var o = tt(e);
                return o.__iterateUncached = function(o, a) {
                    var i = this;
                    if (a) return this.cacheResult().__iterate(o, a);
                    var l = !0,
                        s = 0;
                    return e.__iterate(function(e, a, u) {
                        if (!(l && (l = t.call(n, e, a, u)))) return s++, o(e, r ? a : s - 1, i)
                    }), s
                }, o.__iteratorUncached = function(o, a) {
                    var i = this;
                    if (a) return this.cacheResult().__iterator(o, a);
                    var l = e.__iterator(O, a),
                        s = !0,
                        u = 0;
                    return new U(function() {
                        var e, a, c;
                        do {
                            if (e = l.next(), e.done) return r || o === F ? e : o === A ? V(o, u++, void 0, e) : V(o, u++, e.value[1], e);
                            var d = e.value;
                            a = d[0], c = d[1], s && (s = t.call(n, c, a, i))
                        } while (s);
                        return o === O ? e : V(o, a, c, e)
                    })
                }, o
            }

            function He(e, t) {
                var n = v(e),
                    r = [e].concat(t).map(function(e) {
                        return b(e) ? n && (e = N(e)) : e = n ? ue(e) : ce(Array.isArray(e) ? e : [e]), e
                    }).filter(function(e) {
                        return e.size !== 0
                    });
                if (r.length === 0) return e;
                if (r.length === 1) {
                    var o = r[0];
                    if (o === e || n && v(o) || S(e) && S(o)) return o
                }
                var a = new ne(r);
                return n ? a = a.toKeyedSeq() : S(e) || (a = a.toSetSeq()), a = a.flatten(!0), a.size = r.reduce(function(e, t) {
                    if (e !== void 0) {
                        var n = t.size;
                        if (n !== void 0) return e + n
                    }
                }, 0), a
            }

            function Ge(e, t, n) {
                var r = tt(e);
                return r.__iterateUncached = function(o, a) {
                    if (a) return this.cacheResult().__iterate(o, a);
                    var i = 0,
                        l = !1;

                    function s(e, u) {
                        e.__iterate(function(e, a) {
                            return (!t || u < t) && b(e) ? s(e, u + 1) : (i++, o(e, n ? a : i - 1, r) === !1 && (l = !0)), !l
                        }, a)
                    }
                    return s(e, 0), i
                }, r.__iteratorUncached = function(r, o) {
                    if (o) return this.cacheResult().__iterator(r, o);
                    var a = e.__iterator(r, o),
                        i = [],
                        l = 0;
                    return new U(function() {
                        for (; a;) {
                            var e = a.next();
                            if (e.done !== !1) {
                                a = i.pop();
                                continue
                            }
                            var s = e.value;
                            if (r === O && (s = s[1]), (!t || i.length < t) && b(s)) i.push(a), a = s.__iterator(r, o);
                            else return n ? e : V(r, l++, s, e)
                        }
                        return H()
                    })
                }, r
            }

            function ze(e, t, n) {
                var r = et(e);
                return e.toSeq().map(function(o, a) {
                    return r(t.call(n, o, a, e))
                }).flatten(!0)
            }

            function je(e, t) {
                var n = tt(e);
                return n.size = e.size && e.size * 2 - 1, n.__iterateUncached = function(n, r) {
                    var o = this,
                        a = 0;
                    return e.__iterate(function(e) {
                        return (!a || n(t, a++, o) !== !1) && n(e, a++, o) !== !1
                    }, r), a
                }, n.__iteratorUncached = function(n, r) {
                    var o = e.__iterator(F, r),
                        a = 0,
                        i;
                    return new U(function() {
                        return (!i || a % 2) && (i = o.next(), i.done) ? i : a % 2 ? V(n, a++, t) : V(n, a++, i.value, i)
                    })
                }, n
            }

            function Ke(e, t, n) {
                t || (t = rt);
                var r = v(e),
                    o = 0,
                    a = e.toSeq().map(function(t, r) {
                        return [r, t, o++, n ? n(t, r, e) : t]
                    }).valueSeq().toArray();
                return a.sort(function(e, n) {
                    return t(e[3], n[3]) || e[2] - n[2]
                }).forEach(r ? function(e, t) {
                    a[t].length = 2
                } : function(e, t) {
                    a[t] = e[1]
                }), r ? J(a) : S(e) ? Z(a) : ee(a)
            }

            function Qe(e, t, n) {
                if (t || (t = rt), n) {
                    var r = e.toSeq().map(function(t, r) {
                        return [t, n(t, r, e)]
                    }).reduce(function(e, n) {
                        return Xe(t, e[1], n[1]) ? n : e
                    });
                    return r && r[0]
                }
                return e.reduce(function(e, n) {
                    return Xe(t, e, n) ? n : e
                })
            }

            function Xe(e, t, n) {
                var r = e(n, t);
                return r === 0 && n !== t && (n == null || n !== n) || r > 0
            }

            function Ye(e, t, n, r) {
                var o = tt(e),
                    a = new ne(n).map(function(e) {
                        return e.size
                    });
                return o.size = r ? a.max() : a.min(), o.__iterate = function(e, t) {
                    for (var n = this, r = this.__iterator(F, t), o, a = 0; !(o = r.next()).done && e(o.value, a++, n) !== !1;);
                    return a
                }, o.__iteratorUncached = function(e, o) {
                    var a = n.map(function(e) {
                            return e = P(e), j(o ? e.reverse() : e)
                        }),
                        i = 0,
                        l = !1;
                    return new U(function() {
                        var n;
                        return l || (n = a.map(function(e) {
                            return e.next()
                        }), l = r ? n.every(function(e) {
                            return e.done
                        }) : n.some(function(e) {
                            return e.done
                        })), l ? H() : V(e, i++, t.apply(null, n.map(function(e) {
                            return e.value
                        })))
                    })
                }, o
            }

            function Je(e, t) {
                return e === t ? e : ie(e) ? t : e.constructor(t)
            }

            function Ze(e) {
                if (e !== Object(e)) throw new TypeError("Expected [K, V] tuple: " + e)
            }

            function et(e) {
                return v(e) ? N : S(e) ? M : w
            }

            function tt(e) {
                return Object.create((v(e) ? J : S(e) ? Z : ee).prototype)
            }

            function nt() {
                return this._iter.cacheResult ? (this._iter.cacheResult(), this.size = this._iter.size, this) : Y.prototype.cacheResult.call(this)
            }

            function rt(e, t) {
                return e === void 0 && t === void 0 ? 0 : e === void 0 ? 1 : t === void 0 ? -1 : e > t ? 1 : e < t ? -1 : 0
            }

            function ot(e, t) {
                t = t || 0;
                for (var n = Math.max(0, e.length - t), r = new Array(n), o = 0; o < n; o++) r[o] = e[o + t];
                return r
            }

            function at(e, t) {
                if (!e) throw new Error(t)
            }

            function it(e) {
                e !== 1 / 0 || at(0, 14567)
            }

            function lt(e) {
                if (X(e) && typeof e != "string") return e;
                if (L(e)) return e.toArray();
                throw new TypeError("Invalid keyPath: expected Ordered Collection or Array: " + e)
            }

            function st(e) {
                return e && (e.constructor === Object || e.constructor === void 0)
            }

            function ut(e) {
                return C(e) || Array.isArray(e) || st(e)
            }

            function ct(e) {
                try {
                    return typeof e == "string" ? JSON.stringify(e) : String(e)
                } catch (t) {
                    return JSON.stringify(e)
                }
            }

            function dt(e, t) {
                return C(e) ? e.has(t) : ut(e) && Q.call(e, t)
            }

            function mt(e, t, n) {
                return C(e) ? e.get(t, n) : dt(e, t) ? typeof e.get == "function" ? e.get(t) : e[t] : n
            }

            function pt(e) {
                if (Array.isArray(e)) return ot(e);
                var t = {};
                for (var n in e) Q.call(e, n) && (t[n] = e[n]);
                return t
            }

            function _t(e, t) {
                if (!ut(e)) throw new TypeError("Cannot update non-data-structure value: " + e);
                if (C(e)) {
                    if (!e.remove) throw new TypeError("Cannot update immutable value without .remove() method: " + e);
                    return e.remove(t)
                }
                if (!Q.call(e, t)) return e;
                var n = pt(e);
                return Array.isArray(n) ? n.splice(t, 1) : delete n[t], n
            }

            function ft(e, t, n) {
                if (!ut(e)) throw new TypeError("Cannot update non-data-structure value: " + e);
                if (C(e)) {
                    if (!e.set) throw new TypeError("Cannot update immutable value without .set() method: " + e);
                    return e.set(t, n)
                }
                if (Q.call(e, t) && n === e[t]) return e;
                var r = pt(e);
                return r[t] = n, r
            }

            function gt(e, t, n, r) {
                r || (r = n, n = void 0);
                var o = ht(C(e), e, lt(t), 0, n, r);
                return o === a ? n : o
            }

            function ht(e, t, n, r, o, i) {
                var l = t === a;
                if (r === n.length) {
                    var s = l ? o : t,
                        u = i(s);
                    return u === s ? t : u
                }
                if (!l && !ut(t)) throw new TypeError("Cannot update within non-data-structure value in path [" + n.slice(0, r).map(ct) + "]: " + t);
                var c = n[r],
                    d = l ? a : mt(t, c, a),
                    m = ht(d === a ? e : C(d), d, n, r + 1, o, i);
                return m === d ? t : m === a ? _t(t, c) : ft(l ? e ? rn() : {} : t, c, m)
            }

            function yt(e, t, n) {
                return gt(e, t, a, function() {
                    return n
                })
            }

            function Ct(e, t) {
                return yt(this, e, t)
            }

            function bt(e, t) {
                return gt(e, t, function() {
                    return a
                })
            }

            function vt(e) {
                return bt(this, e)
            }

            function St(e, t, n, r) {
                return gt(e, [t], n, r)
            }

            function Rt(e, t, n) {
                return arguments.length === 1 ? e(this) : St(this, e, t, n)
            }

            function Lt(e, t, n) {
                return gt(this, e, t, n)
            }

            function Et() {
                for (var e = [], t = arguments.length; t--;) e[t] = arguments[t];
                return It(this, e)
            }

            function kt(e) {
                for (var t = [], n = arguments.length - 1; n-- > 0;) t[n] = arguments[n + 1];
                return It(this, t, e)
            }

            function It(e, t, n) {
                for (var r = [], o = 0; o < t.length; o++) {
                    var i = N(t[o]);
                    i.size !== 0 && r.push(i)
                }
                return r.length === 0 ? e : e.size === 0 && !e.__ownerID && r.length === 1 ? e.constructor(r[0]) : e.withMutations(function(e) {
                    for (var t = n ? function(t, r) {
                            St(e, r, a, function(e) {
                                return e === a ? t : n(e, t, r)
                            })
                        } : function(t, n) {
                            e.set(n, t)
                        }, o = 0; o < r.length; o++) r[o].forEach(t)
                })
            }

            function Tt(e) {
                for (var t = [], n = arguments.length - 1; n-- > 0;) t[n] = arguments[n + 1];
                return Nt(e, t)
            }

            function Dt(e, t) {
                for (var n = [], r = arguments.length - 2; r-- > 0;) n[r] = arguments[r + 2];
                return Nt(t, n, e)
            }

            function xt(e) {
                for (var t = [], n = arguments.length - 1; n-- > 0;) t[n] = arguments[n + 1];
                return Pt(e, t)
            }

            function $t(e, t) {
                for (var n = [], r = arguments.length - 2; r-- > 0;) n[r] = arguments[r + 2];
                return Pt(t, n, e)
            }

            function Pt(e, t, n) {
                return Nt(e, t, Mt(n))
            }

            function Nt(e, t, n) {
                if (!ut(e)) throw new TypeError("Cannot merge into non-data-structure value: " + e);
                if (C(e)) return e.mergeWith ? e.mergeWith.apply(e, [n].concat(t)) : e.concat.apply(e, t);
                for (var r = Array.isArray(e), o = e, a = r ? M : N, i = r ? function(t) {
                        o === e && (o = pt(o)), o.push(t)
                    } : function(t, r) {
                        var a = Q.call(o, r),
                            i = a && n ? n(o[r], t, r) : t;
                        (!a || i !== o[r]) && (o === e && (o = pt(o)), o[r] = i)
                    }, l = 0; l < t.length; l++) a(t[l]).forEach(i);
                return o
            }

            function Mt(e) {
                function t(n, r, o) {
                    return ut(n) && ut(r) ? Nt(n, [r], t) : e ? e(n, r, o) : r
                }
                return t
            }

            function wt() {
                for (var e = [], t = arguments.length; t--;) e[t] = arguments[t];
                return Pt(this, e)
            }

            function At(e) {
                for (var t = [], n = arguments.length - 1; n-- > 0;) t[n] = arguments[n + 1];
                return Pt(this, t, e)
            }

            function Ft(e) {
                for (var t = [], n = arguments.length - 1; n-- > 0;) t[n] = arguments[n + 1];
                return gt(this, e, rn(), function(e) {
                    return Nt(e, t)
                })
            }

            function Ot(e) {
                for (var t = [], n = arguments.length - 1; n-- > 0;) t[n] = arguments[n + 1];
                return gt(this, e, rn(), function(e) {
                    return Pt(e, t)
                })
            }

            function Bt(e) {
                var t = this.asMutable();
                return e(t), t.wasAltered() ? t.__ensureOwner(this.__ownerID) : this
            }

            function Wt() {
                return this.__ownerID ? this : this.__ensureOwner(new c)
            }

            function qt() {
                return this.__ensureOwner()
            }

            function Ut() {
                return this.__altered
            }
            var Vt = (function(e) {
                function t(t) {
                    return t == null ? rn() : Ht(t) && !L(t) ? t : rn().withMutations(function(n) {
                        var r = e(t);
                        it(r.size), r.forEach(function(e, t) {
                            return n.set(t, e)
                        })
                    })
                }
                return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.of = function() {
                    for (var e = [], t = arguments.length; t--;) e[t] = arguments[t];
                    return rn().withMutations(function(t) {
                        for (var n = 0; n < e.length; n += 2) {
                            if (n + 1 >= e.length) throw new Error("Missing value for key: " + e[n]);
                            t.set(e[n], e[n + 1])
                        }
                    })
                }, t.prototype.toString = function() {
                    return this.__toString("Map {", "}")
                }, t.prototype.get = function(t, n) {
                    return this._root ? this._root.get(0, void 0, t, n) : n
                }, t.prototype.set = function(t, n) {
                    return on(this, t, n)
                }, t.prototype.remove = function(t) {
                    return on(this, t, a)
                }, t.prototype.deleteAll = function(t) {
                    var e = P(t);
                    return e.size === 0 ? this : this.withMutations(function(t) {
                        e.forEach(function(e) {
                            return t.remove(e)
                        })
                    })
                }, t.prototype.clear = function() {
                    return this.size === 0 ? this : this.__ownerID ? (this.size = 0, this._root = null, this.__hash = void 0, this.__altered = !0, this) : rn()
                }, t.prototype.sort = function(t) {
                    return wn(Ke(this, t))
                }, t.prototype.sortBy = function(t, n) {
                    return wn(Ke(this, n, t))
                }, t.prototype.__iterator = function(t, n) {
                    return new Jt(this, t, n)
                }, t.prototype.__iterate = function(t, n) {
                    var e = this,
                        r = 0;
                    return this._root && this._root.iterate(function(n) {
                        return r++, t(n[1], n[0], e)
                    }, n), r
                }, t.prototype.__ensureOwner = function(t) {
                    return t === this.__ownerID ? this : t ? tn(this.size, this._root, t, this.__hash) : this.size === 0 ? rn() : (this.__ownerID = t, this.__altered = !1, this)
                }, t
            })(N);

            function Ht(e) {
                return !!(e && e[Gt])
            }
            Vt.isMap = Ht;
            var Gt = "@@__IMMUTABLE_MAP__@@",
                zt = Vt.prototype;
            zt[Gt] = !0, zt[t] = zt.remove, zt.removeAll = zt.deleteAll, zt.concat = zt.merge, zt.setIn = Ct, zt.removeIn = zt.deleteIn = vt, zt.update = Rt, zt.updateIn = Lt, zt.merge = Et, zt.mergeWith = kt, zt.mergeDeep = wt, zt.mergeDeepWith = At, zt.mergeIn = Ft, zt.mergeDeepIn = Ot, zt.withMutations = Bt, zt.wasAltered = Ut, zt.asImmutable = qt, zt["@@transducer/init"] = zt.asMutable = Wt, zt["@@transducer/step"] = function(e, t) {
                return e.set(t[0], t[1])
            }, zt["@@transducer/result"] = function(e) {
                return e.asImmutable()
            };
            var jt = function(t, n) {
                this.ownerID = t, this.entries = n
            };
            jt.prototype.get = function(t, n, r, o) {
                for (var e = this.entries, a = 0, i = e.length; a < i; a++)
                    if (pe(r, e[a][0])) return e[a][1];
                return o
            }, jt.prototype.update = function(t, n, r, o, i, l, s) {
                for (var e = i === a, c = this.entries, d = 0, m = c.length; d < m && !pe(o, c[d][0]); d++);
                var p = d < m;
                if (p ? c[d][1] === i : e) return this;
                if (u(s), (e || !p) && u(l), !(e && c.length === 1)) {
                    if (!p && !e && c.length >= gn) return un(t, c, o, i);
                    var _ = t && t === this.ownerID,
                        f = _ ? c : ot(c);
                    return p ? e ? d === m - 1 ? f.pop() : f[d] = f.pop() : f[d] = [o, i] : f.push([o, i]), _ ? (this.entries = f, this) : new jt(t, f)
                }
            };
            var Kt = function(t, n, r) {
                this.ownerID = t, this.bitmap = n, this.nodes = r
            };
            Kt.prototype.get = function(t, r, a, i) {
                r === void 0 && (r = ge(a));
                var e = 1 << ((t === 0 ? r : r >>> t) & o),
                    l = this.bitmap;
                return (l & e) === 0 ? i : this.nodes[mn(l & e - 1)].get(t + n, r, a, i)
            }, Kt.prototype.update = function(t, r, i, l, s, u, c) {
                i === void 0 && (i = ge(l));
                var e = (r === 0 ? i : i >>> r) & o,
                    d = 1 << e,
                    m = this.bitmap,
                    p = (m & d) !== 0;
                if (!p && s === a) return this;
                var _ = mn(m & d - 1),
                    f = this.nodes,
                    g = p ? f[_] : void 0,
                    h = an(g, t, r + n, i, l, s, u, c);
                if (h === g) return this;
                if (!p && h && f.length >= hn) return dn(t, f, m, e, h);
                if (p && !h && f.length === 2 && ln(f[_ ^ 1])) return f[_ ^ 1];
                if (p && h && f.length === 1 && ln(h)) return h;
                var y = t && t === this.ownerID,
                    C = p ? h ? m : m ^ d : m | d,
                    b = p ? h ? pn(f, _, h, y) : fn(f, _, y) : _n(f, _, h, y);
                return y ? (this.bitmap = C, this.nodes = b, this) : new Kt(t, C, b)
            };
            var Qt = function(t, n, r) {
                this.ownerID = t, this.count = n, this.nodes = r
            };
            Qt.prototype.get = function(t, r, a, i) {
                r === void 0 && (r = ge(a));
                var e = (t === 0 ? r : r >>> t) & o,
                    l = this.nodes[e];
                return l ? l.get(t + n, r, a, i) : i
            }, Qt.prototype.update = function(t, r, i, l, s, u, c) {
                i === void 0 && (i = ge(l));
                var e = (r === 0 ? i : i >>> r) & o,
                    d = s === a,
                    m = this.nodes,
                    p = m[e];
                if (d && !p) return this;
                var _ = an(p, t, r + n, i, l, s, u, c);
                if (_ === p) return this;
                var f = this.count;
                if (!p) f++;
                else if (!_ && (f--, f < yn)) return cn(t, m, f, e);
                var g = t && t === this.ownerID,
                    h = pn(m, e, _, g);
                return g ? (this.count = f, this.nodes = h, this) : new Qt(t, f, h)
            };
            var Xt = function(t, n, r) {
                this.ownerID = t, this.keyHash = n, this.entries = r
            };
            Xt.prototype.get = function(t, n, r, o) {
                for (var e = this.entries, a = 0, i = e.length; a < i; a++)
                    if (pe(r, e[a][0])) return e[a][1];
                return o
            }, Xt.prototype.update = function(t, n, r, o, i, l, s) {
                r === void 0 && (r = ge(o));
                var e = i === a;
                if (r !== this.keyHash) return e ? this : (u(s), u(l), sn(this, t, n, r, [o, i]));
                for (var c = this.entries, d = 0, m = c.length; d < m && !pe(o, c[d][0]); d++);
                var p = d < m;
                if (p ? c[d][1] === i : e) return this;
                if (u(s), (e || !p) && u(l), e && m === 2) return new Yt(t, this.keyHash, c[d ^ 1]);
                var _ = t && t === this.ownerID,
                    f = _ ? c : ot(c);
                return p ? e ? d === m - 1 ? f.pop() : f[d] = f.pop() : f[d] = [o, i] : f.push([o, i]), _ ? (this.entries = f, this) : new Xt(t, this.keyHash, f)
            };
            var Yt = function(t, n, r) {
                this.ownerID = t, this.keyHash = n, this.entry = r
            };
            Yt.prototype.get = function(t, n, r, o) {
                return pe(r, this.entry[0]) ? this.entry[1] : o
            }, Yt.prototype.update = function(t, n, r, o, i, l, s) {
                var e = i === a,
                    c = pe(o, this.entry[0]);
                if (c ? i === this.entry[1] : e) return this;
                if (u(s), e) {
                    u(l);
                    return
                }
                return c ? t && t === this.ownerID ? (this.entry[1] = i, this) : new Yt(t, this.keyHash, [o, i]) : (u(l), sn(this, t, n, ge(o), [o, i]))
            }, jt.prototype.iterate = Xt.prototype.iterate = function(e, t) {
                for (var n = this.entries, r = 0, o = n.length - 1; r <= o; r++)
                    if (e(n[t ? o - r : r]) === !1) return !1
            }, Kt.prototype.iterate = Qt.prototype.iterate = function(e, t) {
                for (var n = this.nodes, r = 0, o = n.length - 1; r <= o; r++) {
                    var a = n[t ? o - r : r];
                    if (a && a.iterate(e, t) === !1) return !1
                }
            }, Yt.prototype.iterate = function(e, t) {
                return e(this.entry)
            };
            var Jt = (function(e) {
                function t(e, t, n) {
                    this._type = t, this._reverse = n, this._stack = e._root && en(e._root)
                }
                return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.next = function() {
                    for (var e = this, t = this._type, n = this._stack; n;) {
                        var r = n.node,
                            o = n.index++,
                            a = void 0;
                        if (r.entry) {
                            if (o === 0) return Zt(t, r.entry)
                        } else if (r.entries) {
                            if (a = r.entries.length - 1, o <= a) return Zt(t, r.entries[e._reverse ? a - o : o])
                        } else if (a = r.nodes.length - 1, o <= a) {
                            var i = r.nodes[e._reverse ? a - o : o];
                            if (i) {
                                if (i.entry) return Zt(t, i.entry);
                                n = e._stack = en(i, n)
                            }
                            continue
                        }
                        n = e._stack = e._stack.__prev
                    }
                    return H()
                }, t
            })(U);

            function Zt(e, t) {
                return V(e, t[0], t[1])
            }

            function en(e, t) {
                return {
                    node: e,
                    index: 0,
                    __prev: t
                }
            }

            function tn(e, t, n, r) {
                var o = Object.create(zt);
                return o.size = e, o._root = t, o.__ownerID = n, o.__hash = r, o.__altered = !1, o
            }
            var nn;

            function rn() {
                return nn || (nn = tn(0))
            }

            function on(e, t, n) {
                var r, o;
                if (e._root) {
                    var u = s(i),
                        c = s(l);
                    if (r = an(e._root, e.__ownerID, 0, void 0, t, n, u, c), !c.value) return e;
                    o = e.size + (u.value ? n === a ? -1 : 1 : 0)
                } else {
                    if (n === a) return e;
                    o = 1, r = new jt(e.__ownerID, [
                        [t, n]
                    ])
                }
                return e.__ownerID ? (e.size = o, e._root = r, e.__hash = void 0, e.__altered = !0, e) : r ? tn(o, r) : rn()
            }

            function an(e, t, n, r, o, i, l, s) {
                return e ? e.update(t, n, r, o, i, l, s) : i === a ? e : (u(s), u(l), new Yt(t, r, [o, i]))
            }

            function ln(e) {
                return e.constructor === Yt || e.constructor === Xt
            }

            function sn(e, t, r, a, i) {
                if (e.keyHash === a) return new Xt(t, a, [e.entry, i]);
                var l = (r === 0 ? e.keyHash : e.keyHash >>> r) & o,
                    s = (r === 0 ? a : a >>> r) & o,
                    u, c = l === s ? [sn(e, t, r + n, a, i)] : (u = new Yt(t, a, i), l < s ? [e, u] : [u, e]);
                return new Kt(t, 1 << l | 1 << s, c)
            }

            function un(e, t, n, r) {
                e || (e = new c);
                for (var o = new Yt(e, ge(n), [n, r]), a = 0; a < t.length; a++) {
                    var i = t[a];
                    o = o.update(e, 0, void 0, i[0], i[1])
                }
                return o
            }

            function cn(e, t, n, r) {
                for (var o = 0, a = 0, i = new Array(n), l = 0, s = 1, u = t.length; l < u; l++, s <<= 1) {
                    var c = t[l];
                    c !== void 0 && l !== r && (o |= s, i[a++] = c)
                }
                return new Kt(e, o, i)
            }

            function dn(e, t, n, o, a) {
                for (var i = 0, l = new Array(r), s = 0; n !== 0; s++, n >>>= 1) l[s] = n & 1 ? t[i++] : void 0;
                return l[o] = a, new Qt(e, i + 1, l)
            }

            function mn(e) {
                return e -= e >> 1 & 1431655765, e = (e & 858993459) + (e >> 2 & 858993459), e = e + (e >> 4) & 252645135, e += e >> 8, e += e >> 16, e & 127
            }

            function pn(e, t, n, r) {
                var o = r ? e : ot(e);
                return o[t] = n, o
            }

            function _n(e, t, n, r) {
                var o = e.length + 1;
                if (r && t + 1 === o) return e[t] = n, e;
                for (var a = new Array(o), i = 0, l = 0; l < o; l++) l === t ? (a[l] = n, i = -1) : a[l] = e[l + i];
                return a
            }

            function fn(e, t, n) {
                var r = e.length - 1;
                if (n && t === r) return e.pop(), e;
                for (var o = new Array(r), a = 0, i = 0; i < r; i++) i === t && (a = 1), o[i] = e[i + a];
                return o
            }
            var gn = r / 4,
                hn = r / 2,
                yn = r / 4,
                Cn = (function(e) {
                    function t(t) {
                        var o = Tn();
                        if (t == null) return o;
                        if (bn(t)) return t;
                        var a = e(t),
                            i = a.size;
                        return i === 0 ? o : (it(i), i > 0 && i < r ? kn(0, i, n, null, new Rn(a.toArray())) : o.withMutations(function(e) {
                            e.setSize(i), a.forEach(function(t, n) {
                                return e.set(n, t)
                            })
                        }))
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.of = function() {
                        return this(arguments)
                    }, t.prototype.toString = function() {
                        return this.__toString("List [", "]")
                    }, t.prototype.get = function(t, n) {
                        if (t = m(this, t), t >= 0 && t < this.size) {
                            t += this._origin;
                            var e = Pn(this, t);
                            return e && e.array[t & o]
                        }
                        return n
                    }, t.prototype.set = function(t, n) {
                        return Dn(this, t, n)
                    }, t.prototype.remove = function(t) {
                        return this.has(t) ? t === 0 ? this.shift() : t === this.size - 1 ? this.pop() : this.splice(t, 1) : this
                    }, t.prototype.insert = function(t, n) {
                        return this.splice(t, 0, n)
                    }, t.prototype.clear = function() {
                        return this.size === 0 ? this : this.__ownerID ? (this.size = this._origin = this._capacity = 0, this._level = n, this._root = this._tail = null, this.__hash = void 0, this.__altered = !0, this) : Tn()
                    }, t.prototype.push = function() {
                        var e = arguments,
                            t = this.size;
                        return this.withMutations(function(n) {
                            Nn(n, 0, t + e.length);
                            for (var r = 0; r < e.length; r++) n.set(t + r, e[r])
                        })
                    }, t.prototype.pop = function() {
                        return Nn(this, 0, -1)
                    }, t.prototype.unshift = function() {
                        var e = arguments;
                        return this.withMutations(function(t) {
                            Nn(t, -e.length);
                            for (var n = 0; n < e.length; n++) t.set(n, e[n])
                        })
                    }, t.prototype.shift = function() {
                        return Nn(this, 1)
                    }, t.prototype.concat = function() {
                        for (var t = arguments, n = [], r = 0; r < arguments.length; r++) {
                            var o = t[r],
                                a = e(typeof o != "string" && G(o) ? o : [o]);
                            a.size !== 0 && n.push(a)
                        }
                        return n.length === 0 ? this : this.size === 0 && !this.__ownerID && n.length === 1 ? this.constructor(n[0]) : this.withMutations(function(e) {
                            n.forEach(function(t) {
                                return t.forEach(function(t) {
                                    return e.push(t)
                                })
                            })
                        })
                    }, t.prototype.setSize = function(t) {
                        return Nn(this, 0, t)
                    }, t.prototype.slice = function(t, n) {
                        var e = this.size;
                        return _(t, n, e) ? this : Nn(this, f(t, e), g(n, e))
                    }, t.prototype.__iterator = function(t, n) {
                        var e = n ? this.size : 0,
                            r = En(this, n);
                        return new U(function() {
                            var o = r();
                            return o === Ln ? H() : V(t, n ? --e : e++, o)
                        })
                    }, t.prototype.__iterate = function(t, n) {
                        for (var e = this, r = n ? this.size : 0, o = En(this, n), a;
                            (a = o()) !== Ln && t(a, n ? --r : r++, e) !== !1;);
                        return r
                    }, t.prototype.__ensureOwner = function(t) {
                        return t === this.__ownerID ? this : t ? kn(this._origin, this._capacity, this._level, this._root, this._tail, t, this.__hash) : this.size === 0 ? Tn() : (this.__ownerID = t, this.__altered = !1, this)
                    }, t
                })(M);

            function bn(e) {
                return !!(e && e[vn])
            }
            Cn.isList = bn;
            var vn = "@@__IMMUTABLE_LIST__@@",
                Sn = Cn.prototype;
            Sn[vn] = !0, Sn[t] = Sn.remove, Sn.merge = Sn.concat, Sn.setIn = Ct, Sn.deleteIn = Sn.removeIn = vt, Sn.update = Rt, Sn.updateIn = Lt, Sn.mergeIn = Ft, Sn.mergeDeepIn = Ot, Sn.withMutations = Bt, Sn.wasAltered = Ut, Sn.asImmutable = qt, Sn["@@transducer/init"] = Sn.asMutable = Wt, Sn["@@transducer/step"] = function(e, t) {
                return e.push(t)
            }, Sn["@@transducer/result"] = function(e) {
                return e.asImmutable()
            };
            var Rn = function(t, n) {
                this.array = t, this.ownerID = n
            };
            Rn.prototype.removeBefore = function(t, r, a) {
                if (a === r ? 1 << r : this.array.length === 0) return this;
                var e = a >>> r & o;
                if (e >= this.array.length) return new Rn([], t);
                var i = e === 0,
                    l;
                if (r > 0) {
                    var s = this.array[e];
                    if (l = s && s.removeBefore(t, r - n, a), l === s && i) return this
                }
                if (i && !l) return this;
                var u = $n(this, t);
                if (!i)
                    for (var c = 0; c < e; c++) u.array[c] = void 0;
                return l && (u.array[e] = l), u
            }, Rn.prototype.removeAfter = function(t, r, a) {
                if (a === (r ? 1 << r : 0) || this.array.length === 0) return this;
                var e = a - 1 >>> r & o;
                if (e >= this.array.length) return this;
                var i;
                if (r > 0) {
                    var l = this.array[e];
                    if (i = l && l.removeAfter(t, r - n, a), i === l && e === this.array.length - 1) return this
                }
                var s = $n(this, t);
                return s.array.splice(e + 1), i && (s.array[e] = i), s
            };
            var Ln = {};

            function En(e, t) {
                var o = e._origin,
                    a = e._capacity,
                    i = Mn(a),
                    l = e._tail;
                return s(e._root, e._level, 0);

                function s(e, t, n) {
                    return t === 0 ? u(e, n) : c(e, t, n)
                }

                function u(e, n) {
                    var s = n === i ? l && l.array : e && e.array,
                        u = n > o ? 0 : o - n,
                        c = a - n;
                    return c > r && (c = r),
                        function() {
                            if (u === c) return Ln;
                            var e = t ? --c : u++;
                            return s && s[e]
                        }
                }

                function c(e, i, l) {
                    var u, c = e && e.array,
                        d = l > o ? 0 : o - l >> i,
                        m = (a - l >> i) + 1;
                    return m > r && (m = r),
                        function() {
                            for (;;) {
                                if (u) {
                                    var e = u();
                                    if (e !== Ln) return e;
                                    u = null
                                }
                                if (d === m) return Ln;
                                var r = t ? --m : d++;
                                u = s(c && c[r], i - n, l + (r << i))
                            }
                        }
                }
            }

            function kn(e, t, n, r, o, a, i) {
                var l = Object.create(Sn);
                return l.size = t - e, l._origin = e, l._capacity = t, l._level = n, l._root = r, l._tail = o, l.__ownerID = a, l.__hash = i, l.__altered = !1, l
            }
            var In;

            function Tn() {
                return In || (In = kn(0, 0, n))
            }

            function Dn(e, t, n) {
                if (t = m(e, t), t !== t) return e;
                if (t >= e.size || t < 0) return e.withMutations(function(e) {
                    t < 0 ? Nn(e, t).set(0, n) : Nn(e, 0, t + 1).set(t, n)
                });
                t += e._origin;
                var r = e._tail,
                    o = e._root,
                    a = s(l);
                return t >= Mn(e._capacity) ? r = xn(r, e.__ownerID, 0, t, n, a) : o = xn(o, e.__ownerID, e._level, t, n, a), a.value ? e.__ownerID ? (e._root = o, e._tail = r, e.__hash = void 0, e.__altered = !0, e) : kn(e._origin, e._capacity, e._level, o, r) : e
            }

            function xn(e, t, r, a, i, l) {
                var s = a >>> r & o,
                    c = e && s < e.array.length;
                if (!c && i === void 0) return e;
                var d;
                if (r > 0) {
                    var m = e && e.array[s],
                        p = xn(m, t, r - n, a, i, l);
                    return p === m ? e : (d = $n(e, t), d.array[s] = p, d)
                }
                return c && e.array[s] === i ? e : (u(l), d = $n(e, t), i === void 0 && s === d.array.length - 1 ? d.array.pop() : d.array[s] = i, d)
            }

            function $n(e, t) {
                return t && e && t === e.ownerID ? e : new Rn(e ? e.array.slice() : [], t)
            }

            function Pn(e, t) {
                if (t >= Mn(e._capacity)) return e._tail;
                if (t < 1 << e._level + n) {
                    for (var r = e._root, a = e._level; r && a > 0;) r = r.array[t >>> a & o], a -= n;
                    return r
                }
            }

            function Nn(e, t, r) {
                t !== void 0 && (t |= 0), r !== void 0 && (r |= 0);
                var a = e.__ownerID || new c,
                    i = e._origin,
                    l = e._capacity,
                    s = i + t,
                    u = r === void 0 ? l : r < 0 ? l + r : i + r;
                if (s === i && u === l) return e;
                if (s >= u) return e.clear();
                for (var d = e._level, m = e._root, p = 0; s + p < 0;) m = new Rn(m && m.array.length ? [void 0, m] : [], a), d += n, p += 1 << d;
                p && (s += p, i += p, u += p, l += p);
                for (var _ = Mn(l), f = Mn(u); f >= 1 << d + n;) m = new Rn(m && m.array.length ? [m] : [], a), d += n;
                var g = e._tail,
                    h = f < _ ? Pn(e, u - 1) : f > _ ? new Rn([], a) : g;
                if (g && f > _ && s < l && g.array.length) {
                    m = $n(m, a);
                    for (var y = m, C = d; C > n; C -= n) {
                        var b = _ >>> C & o;
                        y = y.array[b] = $n(y.array[b], a)
                    }
                    y.array[_ >>> n & o] = g
                }
                if (u < l && (h = h && h.removeAfter(a, 0, u)), s >= f) s -= f, u -= f, d = n, m = null, h = h && h.removeBefore(a, 0, s);
                else if (s > i || f < _) {
                    for (p = 0; m;) {
                        var v = s >>> d & o;
                        if (v !== f >>> d & o) break;
                        v && (p += (1 << d) * v), d -= n, m = m.array[v]
                    }
                    m && s > i && (m = m.removeBefore(a, d, s - p)), m && f < _ && (m = m.removeAfter(a, d, f - p)), p && (s -= p, u -= p)
                }
                return e.__ownerID ? (e.size = u - s, e._origin = s, e._capacity = u, e._level = d, e._root = m, e._tail = h, e.__hash = void 0, e.__altered = !0, e) : kn(s, u, d, m, h)
            }

            function Mn(e) {
                return e < r ? 0 : e - 1 >>> n << n
            }
            var wn = (function(e) {
                function t(e) {
                    return e == null ? Bn() : An(e) ? e : Bn().withMutations(function(t) {
                        var n = N(e);
                        it(n.size), n.forEach(function(e, n) {
                            return t.set(n, e)
                        })
                    })
                }
                return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.of = function() {
                    return this(arguments)
                }, t.prototype.toString = function() {
                    return this.__toString("OrderedMap {", "}")
                }, t.prototype.get = function(t, n) {
                    var e = this._map.get(t);
                    return e !== void 0 ? this._list.get(e)[1] : n
                }, t.prototype.clear = function() {
                    return this.size === 0 ? this : this.__ownerID ? (this.size = 0, this._map.clear(), this._list.clear(), this) : Bn()
                }, t.prototype.set = function(t, n) {
                    return Wn(this, t, n)
                }, t.prototype.remove = function(t) {
                    return Wn(this, t, a)
                }, t.prototype.wasAltered = function() {
                    return this._map.wasAltered() || this._list.wasAltered()
                }, t.prototype.__iterate = function(t, n) {
                    var e = this;
                    return this._list.__iterate(function(n) {
                        return n && t(n[1], n[0], e)
                    }, n)
                }, t.prototype.__iterator = function(t, n) {
                    return this._list.fromEntrySeq().__iterator(t, n)
                }, t.prototype.__ensureOwner = function(t) {
                    if (t === this.__ownerID) return this;
                    var e = this._map.__ensureOwner(t),
                        n = this._list.__ensureOwner(t);
                    return t ? Fn(e, n, t, this.__hash) : this.size === 0 ? Bn() : (this.__ownerID = t, this._map = e, this._list = n, this)
                }, t
            })(Vt);

            function An(e) {
                return Ht(e) && L(e)
            }
            wn.isOrderedMap = An, wn.prototype[x] = !0, wn.prototype[t] = wn.prototype.remove;

            function Fn(e, t, n, r) {
                var o = Object.create(wn.prototype);
                return o.size = e ? e.size : 0, o._map = e, o._list = t, o.__ownerID = n, o.__hash = r, o
            }
            var On;

            function Bn() {
                return On || (On = Fn(rn(), Tn()))
            }

            function Wn(e, t, n) {
                var o = e._map,
                    i = e._list,
                    l = o.get(t),
                    s = l !== void 0,
                    u, c;
                if (n === a) {
                    if (!s) return e;
                    i.size >= r && i.size >= o.size * 2 ? (c = i.filter(function(e, t) {
                        return e !== void 0 && l !== t
                    }), u = c.toKeyedSeq().map(function(e) {
                        return e[0]
                    }).flip().toMap(), e.__ownerID && (u.__ownerID = c.__ownerID = e.__ownerID)) : (u = o.remove(t), c = l === i.size - 1 ? i.pop() : i.set(l, void 0))
                } else if (s) {
                    if (n === i.get(l)[1]) return e;
                    u = o, c = i.set(l, [t, n])
                } else u = o.set(t, i.size), c = i.set(i.size, [t, n]);
                return e.__ownerID ? (e.size = u.size, e._map = u, e._list = c, e.__hash = void 0, e) : Fn(u, c)
            }
            var qn = (function(e) {
                function t(e) {
                    return e == null ? jn() : Un(e) ? e : jn().pushAll(e)
                }
                return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.of = function() {
                    return this(arguments)
                }, t.prototype.toString = function() {
                    return this.__toString("Stack [", "]")
                }, t.prototype.get = function(t, n) {
                    var e = this._head;
                    for (t = m(this, t); e && t--;) e = e.next;
                    return e ? e.value : n
                }, t.prototype.peek = function() {
                    return this._head && this._head.value
                }, t.prototype.push = function() {
                    var e = arguments;
                    if (arguments.length === 0) return this;
                    for (var t = this.size + arguments.length, n = this._head, r = arguments.length - 1; r >= 0; r--) n = {
                        value: e[r],
                        next: n
                    };
                    return this.__ownerID ? (this.size = t, this._head = n, this.__hash = void 0, this.__altered = !0, this) : Gn(t, n)
                }, t.prototype.pushAll = function(n) {
                    if (n = e(n), n.size === 0) return this;
                    if (this.size === 0 && Un(n)) return n;
                    it(n.size);
                    var t = this.size,
                        r = this._head;
                    return n.__iterate(function(e) {
                        t++, r = {
                            value: e,
                            next: r
                        }
                    }, !0), this.__ownerID ? (this.size = t, this._head = r, this.__hash = void 0, this.__altered = !0, this) : Gn(t, r)
                }, t.prototype.pop = function() {
                    return this.slice(1)
                }, t.prototype.clear = function() {
                    return this.size === 0 ? this : this.__ownerID ? (this.size = 0, this._head = void 0, this.__hash = void 0, this.__altered = !0, this) : jn()
                }, t.prototype.slice = function(n, r) {
                    if (_(n, r, this.size)) return this;
                    var t = f(n, this.size),
                        o = g(r, this.size);
                    if (o !== this.size) return e.prototype.slice.call(this, n, r);
                    for (var a = this.size - t, i = this._head; t--;) i = i.next;
                    return this.__ownerID ? (this.size = a, this._head = i, this.__hash = void 0, this.__altered = !0, this) : Gn(a, i)
                }, t.prototype.__ensureOwner = function(t) {
                    return t === this.__ownerID ? this : t ? Gn(this.size, this._head, t, this.__hash) : this.size === 0 ? jn() : (this.__ownerID = t, this.__altered = !1, this)
                }, t.prototype.__iterate = function(t, n) {
                    var e = this;
                    if (n) return new ne(this.toArray()).__iterate(function(n, r) {
                        return t(n, r, e)
                    }, n);
                    for (var r = 0, o = this._head; o && t(o.value, r++, e) !== !1;) o = o.next;
                    return r
                }, t.prototype.__iterator = function(t, n) {
                    if (n) return new ne(this.toArray()).__iterator(t, n);
                    var e = 0,
                        r = this._head;
                    return new U(function() {
                        if (r) {
                            var n = r.value;
                            return r = r.next, V(t, e++, n)
                        }
                        return H()
                    })
                }, t
            })(M);

            function Un(e) {
                return !!(e && e[Vn])
            }
            qn.isStack = Un;
            var Vn = "@@__IMMUTABLE_STACK__@@",
                Hn = qn.prototype;
            Hn[Vn] = !0, Hn.shift = Hn.pop, Hn.unshift = Hn.push, Hn.unshiftAll = Hn.pushAll, Hn.withMutations = Bt, Hn.wasAltered = Ut, Hn.asImmutable = qt, Hn["@@transducer/init"] = Hn.asMutable = Wt, Hn["@@transducer/step"] = function(e, t) {
                return e.unshift(t)
            }, Hn["@@transducer/result"] = function(e) {
                return e.asImmutable()
            };

            function Gn(e, t, n, r) {
                var o = Object.create(Hn);
                return o.size = e, o._head = t, o.__ownerID = n, o.__hash = r, o.__altered = !1, o
            }
            var zn;

            function jn() {
                return zn || (zn = Gn(0))
            }

            function Kn(e, t) {
                if (e === t) return !0;
                if (!b(t) || e.size !== void 0 && t.size !== void 0 && e.size !== t.size || e.__hash !== void 0 && t.__hash !== void 0 && e.__hash !== t.__hash || v(e) !== v(t) || S(e) !== S(t) || L(e) !== L(t)) return !1;
                if (e.size === 0 && t.size === 0) return !0;
                var n = !R(e);
                if (L(e)) {
                    var r = e.entries();
                    return t.every(function(e, t) {
                        var o = r.next().value;
                        return o && pe(o[1], e) && (n || pe(o[0], t))
                    }) && r.next().done
                }
                var o = !1;
                if (e.size === void 0)
                    if (t.size === void 0) typeof e.cacheResult == "function" && e.cacheResult();
                    else {
                        o = !0;
                        var i = e;
                        e = t, t = i
                    } var l = !0,
                    s = t.__iterate(function(t, r) {
                        if (n ? !e.has(t) : o ? !pe(t, e.get(r, a)) : !pe(e.get(r, a), t)) return l = !1, !1
                    });
                return l && e.size === s
            }

            function Qn(e, t) {
                var n = function(r) {
                    e.prototype[r] = t[r]
                };
                return Object.keys(t).forEach(n), Object.getOwnPropertySymbols && Object.getOwnPropertySymbols(t).forEach(n), e
            }

            function Xn(e) {
                return ut(e) ? Y(e).map(Xn).toJSON() : e
            }
            var Yn = (function(e) {
                function t(t) {
                    return t == null ? or() : Jn(t) && !L(t) ? t : or().withMutations(function(n) {
                        var r = e(t);
                        it(r.size), r.forEach(function(e) {
                            return n.add(e)
                        })
                    })
                }
                return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.of = function() {
                    return this(arguments)
                }, t.fromKeys = function(t) {
                    return this(N(t).keySeq())
                }, t.intersect = function(n) {
                    return n = P(n).toArray(), n.length ? er.intersect.apply(t(n.pop()), n) : or()
                }, t.union = function(n) {
                    return n = P(n).toArray(), n.length ? er.union.apply(t(n.pop()), n) : or()
                }, t.prototype.toString = function() {
                    return this.__toString("Set {", "}")
                }, t.prototype.has = function(t) {
                    return this._map.has(t)
                }, t.prototype.add = function(t) {
                    return tr(this, this._map.set(t, t))
                }, t.prototype.remove = function(t) {
                    return tr(this, this._map.remove(t))
                }, t.prototype.clear = function() {
                    return tr(this, this._map.clear())
                }, t.prototype.union = function() {
                    for (var t = [], n = arguments.length; n--;) t[n] = arguments[n];
                    return t = t.filter(function(e) {
                        return e.size !== 0
                    }), t.length === 0 ? this : this.size === 0 && !this.__ownerID && t.length === 1 ? this.constructor(t[0]) : this.withMutations(function(n) {
                        for (var r = 0; r < t.length; r++) e(t[r]).forEach(function(e) {
                            return n.add(e)
                        })
                    })
                }, t.prototype.intersect = function() {
                    for (var t = [], n = arguments.length; n--;) t[n] = arguments[n];
                    if (t.length === 0) return this;
                    t = t.map(function(t) {
                        return e(t)
                    });
                    var r = [];
                    return this.forEach(function(e) {
                        t.every(function(t) {
                            return t.includes(e)
                        }) || r.push(e)
                    }), this.withMutations(function(e) {
                        r.forEach(function(t) {
                            e.remove(t)
                        })
                    })
                }, t.prototype.subtract = function() {
                    for (var t = [], n = arguments.length; n--;) t[n] = arguments[n];
                    if (t.length === 0) return this;
                    t = t.map(function(t) {
                        return e(t)
                    });
                    var r = [];
                    return this.forEach(function(e) {
                        t.some(function(t) {
                            return t.includes(e)
                        }) && r.push(e)
                    }), this.withMutations(function(e) {
                        r.forEach(function(t) {
                            e.remove(t)
                        })
                    })
                }, t.prototype.sort = function(t) {
                    return Er(Ke(this, t))
                }, t.prototype.sortBy = function(t, n) {
                    return Er(Ke(this, n, t))
                }, t.prototype.wasAltered = function() {
                    return this._map.wasAltered()
                }, t.prototype.__iterate = function(t, n) {
                    var e = this;
                    return this._map.__iterate(function(n) {
                        return t(n, n, e)
                    }, n)
                }, t.prototype.__iterator = function(t, n) {
                    return this._map.__iterator(t, n)
                }, t.prototype.__ensureOwner = function(t) {
                    if (t === this.__ownerID) return this;
                    var e = this._map.__ensureOwner(t);
                    return t ? this.__make(e, t) : this.size === 0 ? this.__empty() : (this.__ownerID = t, this._map = e, this)
                }, t
            })(w);

            function Jn(e) {
                return !!(e && e[Zn])
            }
            Yn.isSet = Jn;
            var Zn = "@@__IMMUTABLE_SET__@@",
                er = Yn.prototype;
            er[Zn] = !0, er[t] = er.remove, er.merge = er.concat = er.union, er.withMutations = Bt, er.asImmutable = qt, er["@@transducer/init"] = er.asMutable = Wt, er["@@transducer/step"] = function(e, t) {
                return e.add(t)
            }, er["@@transducer/result"] = function(e) {
                return e.asImmutable()
            }, er.__empty = or, er.__make = nr;

            function tr(e, t) {
                return e.__ownerID ? (e.size = t.size, e._map = t, e) : t === e._map ? e : t.size === 0 ? e.__empty() : e.__make(t)
            }

            function nr(e, t) {
                var n = Object.create(er);
                return n.size = e ? e.size : 0, n._map = e, n.__ownerID = t, n
            }
            var rr;

            function or() {
                return rr || (rr = nr(rn()))
            }
            var ar = (function(e) {
                    function t(e, n, r) {
                        if (!(this instanceof t)) return new t(e, n, r);
                        if (r !== 0 || at(0, 14568), e = e || 0, n === void 0 && (n = 1 / 0), r = r === void 0 ? 1 : Math.abs(r), n < e && (r = -r), this._start = e, this._end = n, this._step = r, this.size = Math.max(0, Math.ceil((n - e) / r - 1) + 1), this.size === 0) {
                            if (ir) return ir;
                            ir = this
                        }
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.toString = function() {
                        return this.size === 0 ? "Range []" : "Range [ " + this._start + "..." + this._end + (this._step !== 1 ? " by " + this._step : "") + " ]"
                    }, t.prototype.get = function(t, n) {
                        return this.has(t) ? this._start + m(this, t) * this._step : n
                    }, t.prototype.includes = function(t) {
                        var e = (t - this._start) / this._step;
                        return e >= 0 && e < this.size && e === Math.floor(e)
                    }, t.prototype.slice = function(n, r) {
                        return _(n, r, this.size) ? this : (n = f(n, this.size), r = g(r, this.size), r <= n ? new t(0, 0) : new t(this.get(n, this._end), this.get(r, this._end), this._step))
                    }, t.prototype.indexOf = function(t) {
                        var e = t - this._start;
                        if (e % this._step === 0) {
                            var n = e / this._step;
                            if (n >= 0 && n < this.size) return n
                        }
                        return -1
                    }, t.prototype.lastIndexOf = function(t) {
                        return this.indexOf(t)
                    }, t.prototype.__iterate = function(t, n) {
                        for (var e = this, r = this.size, o = this._step, a = n ? this._start + (r - 1) * o : this._start, i = 0; i !== r && t(a, n ? r - ++i : i++, e) !== !1;) a += n ? -o : o;
                        return i
                    }, t.prototype.__iterator = function(t, n) {
                        var e = this.size,
                            r = this._step,
                            o = n ? this._start + (e - 1) * r : this._start,
                            a = 0;
                        return new U(function() {
                            if (a === e) return H();
                            var i = o;
                            return o += n ? -r : r, V(t, n ? e - ++a : a++, i)
                        })
                    }, t.prototype.equals = function(n) {
                        return n instanceof t ? this._start === n._start && this._end === n._end && this._step === n._step : Kn(this, n)
                    }, t
                })(Z),
                ir;

            function lr(e, t, n) {
                for (var r = lt(t), o = 0; o !== r.length;)
                    if (e = mt(e, r[o++], a), e === a) return n;
                return e
            }

            function sr(e, t) {
                return lr(this, e, t)
            }

            function ur(e, t) {
                return lr(e, t, a) !== a
            }

            function cr(e) {
                return ur(this, e)
            }

            function dr() {
                it(this.size);
                var e = {};
                return this.__iterate(function(t, n) {
                    e[n] = t
                }), e
            }
            P.isIterable = b, P.isKeyed = v, P.isIndexed = S, P.isAssociative = R, P.isOrdered = L, P.Iterator = U, Qn(P, {
                toArray: function() {
                    it(this.size);
                    var e = new Array(this.size || 0),
                        t = v(this),
                        n = 0;
                    return this.__iterate(function(r, o) {
                        e[n++] = t ? [o, r] : r
                    }), e
                },
                toIndexedSeq: function() {
                    return new Pe(this)
                },
                toJS: function() {
                    return Xn(this)
                },
                toKeyedSeq: function() {
                    return new $e(this, !0)
                },
                toMap: function() {
                    return Vt(this.toKeyedSeq())
                },
                toObject: dr,
                toOrderedMap: function() {
                    return wn(this.toKeyedSeq())
                },
                toOrderedSet: function() {
                    return Er(v(this) ? this.valueSeq() : this)
                },
                toSet: function() {
                    return Yn(v(this) ? this.valueSeq() : this)
                },
                toSetSeq: function() {
                    return new Ne(this)
                },
                toSeq: function() {
                    return S(this) ? this.toIndexedSeq() : v(this) ? this.toKeyedSeq() : this.toSetSeq()
                },
                toStack: function() {
                    return qn(v(this) ? this.valueSeq() : this)
                },
                toList: function() {
                    return Cn(v(this) ? this.valueSeq() : this)
                },
                toString: function() {
                    return "[Collection]"
                },
                __toString: function(t, n) {
                    return this.size === 0 ? t + n : t + " " + this.toSeq().map(this.__toStringMapper).join(", ") + " " + n
                },
                concat: function() {
                    for (var e = [], t = arguments.length; t--;) e[t] = arguments[t];
                    return Je(this, He(this, e))
                },
                includes: function(t) {
                    return this.some(function(e) {
                        return pe(e, t)
                    })
                },
                entries: function() {
                    return this.__iterator(O)
                },
                every: function(t, n) {
                    it(this.size);
                    var e = !0;
                    return this.__iterate(function(r, o, a) {
                        if (!t.call(n, r, o, a)) return e = !1, !1
                    }), e
                },
                filter: function(t, n) {
                    return Je(this, Oe(this, t, n, !0))
                },
                find: function(t, n, r) {
                    var e = this.findEntry(t, n);
                    return e ? e[1] : r
                },
                forEach: function(t, n) {
                    return it(this.size), this.__iterate(n ? t.bind(n) : t)
                },
                join: function(t) {
                    it(this.size), t = t !== void 0 ? "" + t : ",";
                    var e = "",
                        n = !0;
                    return this.__iterate(function(r) {
                        n ? n = !1 : e += t, e += r != null ? r.toString() : ""
                    }), e
                },
                keys: function() {
                    return this.__iterator(A)
                },
                map: function(t, n) {
                    return Je(this, Ae(this, t, n))
                },
                reduce: function(t, n, r) {
                    return fr(this, t, n, r, arguments.length < 2, !1)
                },
                reduceRight: function(t, n, r) {
                    return fr(this, t, n, r, arguments.length < 2, !0)
                },
                reverse: function() {
                    return Je(this, Fe(this, !0))
                },
                slice: function(t, n) {
                    return Je(this, qe(this, t, n, !0))
                },
                some: function(t, n) {
                    return !this.every(yr(t), n)
                },
                sort: function(t) {
                    return Je(this, Ke(this, t))
                },
                values: function() {
                    return this.__iterator(F)
                },
                butLast: function() {
                    return this.slice(0, -1)
                },
                isEmpty: function() {
                    return this.size !== void 0 ? this.size === 0 : !this.some(function() {
                        return !0
                    })
                },
                count: function(t, n) {
                    return d(t ? this.toSeq().filter(t, n) : this)
                },
                countBy: function(t, n) {
                    return Be(this, t, n)
                },
                equals: function(t) {
                    return Kn(this, t)
                },
                entrySeq: function() {
                    var e = this;
                    if (e._cache) return new ne(e._cache);
                    var t = e.toSeq().map(hr).toIndexedSeq();
                    return t.fromEntrySeq = function() {
                        return e.toSeq()
                    }, t
                },
                filterNot: function(t, n) {
                    return this.filter(yr(t), n)
                },
                findEntry: function(t, n, r) {
                    var e = r;
                    return this.__iterate(function(r, o, a) {
                        if (t.call(n, r, o, a)) return e = [o, r], !1
                    }), e
                },
                findKey: function(t, n) {
                    var e = this.findEntry(t, n);
                    return e && e[0]
                },
                findLast: function(t, n, r) {
                    return this.toKeyedSeq().reverse().find(t, n, r)
                },
                findLastEntry: function(t, n, r) {
                    return this.toKeyedSeq().reverse().findEntry(t, n, r)
                },
                findLastKey: function(t, n) {
                    return this.toKeyedSeq().reverse().findKey(t, n)
                },
                first: function() {
                    return this.find(p)
                },
                flatMap: function(t, n) {
                    return Je(this, ze(this, t, n))
                },
                flatten: function(t) {
                    return Je(this, Ge(this, t, !0))
                },
                fromEntrySeq: function() {
                    return new Me(this)
                },
                get: function(t, n) {
                    return this.find(function(e, n) {
                        return pe(n, t)
                    }, void 0, n)
                },
                getIn: sr,
                groupBy: function(t, n) {
                    return We(this, t, n)
                },
                has: function(t) {
                    return this.get(t, a) !== a
                },
                hasIn: cr,
                isSubset: function(t) {
                    return t = typeof t.includes == "function" ? t : P(t), this.every(function(e) {
                        return t.includes(e)
                    })
                },
                isSuperset: function(t) {
                    return t = typeof t.isSubset == "function" ? t : P(t), t.isSubset(this)
                },
                keyOf: function(t) {
                    return this.findKey(function(e) {
                        return pe(e, t)
                    })
                },
                keySeq: function() {
                    return this.toSeq().map(gr).toIndexedSeq()
                },
                last: function() {
                    return this.toSeq().reverse().first()
                },
                lastKeyOf: function(t) {
                    return this.toKeyedSeq().reverse().keyOf(t)
                },
                max: function(t) {
                    return Qe(this, t)
                },
                maxBy: function(t, n) {
                    return Qe(this, n, t)
                },
                min: function(t) {
                    return Qe(this, t ? Cr(t) : vr)
                },
                minBy: function(t, n) {
                    return Qe(this, n ? Cr(n) : vr, t)
                },
                rest: function() {
                    return this.slice(1)
                },
                skip: function(t) {
                    return t === 0 ? this : this.slice(Math.max(0, t))
                },
                skipLast: function(t) {
                    return t === 0 ? this : this.slice(0, -Math.max(0, t))
                },
                skipWhile: function(t, n) {
                    return Je(this, Ve(this, t, n, !0))
                },
                skipUntil: function(t, n) {
                    return this.skipWhile(yr(t), n)
                },
                sortBy: function(t, n) {
                    return Je(this, Ke(this, n, t))
                },
                take: function(t) {
                    return this.slice(0, Math.max(0, t))
                },
                takeLast: function(t) {
                    return this.slice(-Math.max(0, t))
                },
                takeWhile: function(t, n) {
                    return Je(this, Ue(this, t, n))
                },
                takeUntil: function(t, n) {
                    return this.takeWhile(yr(t), n)
                },
                update: function(t) {
                    return t(this)
                },
                valueSeq: function() {
                    return this.toIndexedSeq()
                },
                hashCode: function() {
                    return this.__hash || (this.__hash = Sr(this))
                }
            });
            var mr = P.prototype;
            mr[I] = !0, mr[q] = mr.values, mr.toJSON = mr.toArray, mr.__toStringMapper = ct, mr.inspect = mr.toSource = function() {
                return this.toString()
            }, mr.chain = mr.flatMap, mr.contains = mr.includes, Qn(N, {
                flip: function() {
                    return Je(this, we(this))
                },
                mapEntries: function(t, n) {
                    var e = this,
                        r = 0;
                    return Je(this, this.toSeq().map(function(o, a) {
                        return t.call(n, [a, o], r++, e)
                    }).fromEntrySeq())
                },
                mapKeys: function(t, n) {
                    var e = this;
                    return Je(this, this.toSeq().flip().map(function(r, o) {
                        return t.call(n, r, o, e)
                    }).flip())
                }
            });
            var pr = N.prototype;
            pr[T] = !0, pr[q] = mr.entries, pr.toJSON = dr, pr.__toStringMapper = function(e, t) {
                return ct(t) + ": " + ct(e)
            }, Qn(M, {
                toKeyedSeq: function() {
                    return new $e(this, !1)
                },
                filter: function(t, n) {
                    return Je(this, Oe(this, t, n, !1))
                },
                findIndex: function(t, n) {
                    var e = this.findEntry(t, n);
                    return e ? e[0] : -1
                },
                indexOf: function(t) {
                    var e = this.keyOf(t);
                    return e === void 0 ? -1 : e
                },
                lastIndexOf: function(t) {
                    var e = this.lastKeyOf(t);
                    return e === void 0 ? -1 : e
                },
                reverse: function() {
                    return Je(this, Fe(this, !1))
                },
                slice: function(t, n) {
                    return Je(this, qe(this, t, n, !1))
                },
                splice: function(t, n) {
                    var e = arguments.length;
                    if (n = Math.max(n || 0, 0), e === 0 || e === 2 && !n) return this;
                    t = f(t, t < 0 ? this.count() : this.size);
                    var r = this.slice(0, t);
                    return Je(this, e === 1 ? r : r.concat(ot(arguments, 2), this.slice(t + n)))
                },
                findLastIndex: function(t, n) {
                    var e = this.findLastEntry(t, n);
                    return e ? e[0] : -1
                },
                first: function() {
                    return this.get(0)
                },
                flatten: function(t) {
                    return Je(this, Ge(this, t, !1))
                },
                get: function(t, n) {
                    return t = m(this, t), t < 0 || this.size === 1 / 0 || this.size !== void 0 && t > this.size ? n : this.find(function(e, n) {
                        return n === t
                    }, void 0, n)
                },
                has: function(t) {
                    return t = m(this, t), t >= 0 && (this.size !== void 0 ? this.size === 1 / 0 || t < this.size : this.indexOf(t) !== -1)
                },
                interpose: function(t) {
                    return Je(this, je(this, t))
                },
                interleave: function() {
                    var e = [this].concat(ot(arguments)),
                        t = Ye(this.toSeq(), Z.of, e),
                        n = t.flatten(!0);
                    return t.size && (n.size = t.size * e.length), Je(this, n)
                },
                keySeq: function() {
                    return ar(0, this.size)
                },
                last: function() {
                    return this.get(-1)
                },
                skipWhile: function(t, n) {
                    return Je(this, Ve(this, t, n, !1))
                },
                zip: function() {
                    var e = [this].concat(ot(arguments));
                    return Je(this, Ye(this, br, e))
                },
                zipAll: function() {
                    var e = [this].concat(ot(arguments));
                    return Je(this, Ye(this, br, e, !0))
                },
                zipWith: function(t) {
                    var e = ot(arguments);
                    return e[0] = this, Je(this, Ye(this, t, e))
                }
            });
            var _r = M.prototype;
            _r[D] = !0, _r[x] = !0, Qn(w, {
                get: function(t, n) {
                    return this.has(t) ? t : n
                },
                includes: function(t) {
                    return this.has(t)
                },
                keySeq: function() {
                    return this.valueSeq()
                }
            }), w.prototype.has = mr.includes, w.prototype.contains = w.prototype.includes, Qn(J, N.prototype), Qn(Z, M.prototype), Qn(ee, w.prototype);

            function fr(e, t, n, r, o, a) {
                return it(e.size), e.__iterate(function(e, a, i) {
                    o ? (o = !1, n = e) : n = t.call(r, n, e, a, i)
                }, a), n
            }

            function gr(e, t) {
                return t
            }

            function hr(e, t) {
                return [t, e]
            }

            function yr(e) {
                return function() {
                    return !e.apply(this, arguments)
                }
            }

            function Cr(e) {
                return function() {
                    return -e.apply(this, arguments)
                }
            }

            function br() {
                return ot(arguments)
            }

            function vr(e, t) {
                return e < t ? 1 : e > t ? -1 : 0
            }

            function Sr(e) {
                if (e.size === 1 / 0) return 0;
                var t = L(e),
                    n = v(e),
                    r = t ? 1 : 0,
                    o = e.__iterate(n ? t ? function(e, t) {
                        r = 31 * r + Lr(ge(e), ge(t)) | 0
                    } : function(e, t) {
                        r = r + Lr(ge(e), ge(t)) | 0
                    } : t ? function(e) {
                        r = 31 * r + ge(e) | 0
                    } : function(e) {
                        r = r + ge(e) | 0
                    });
                return Rr(o, r)
            }

            function Rr(e, t) {
                return t = _e(t, 3432918353), t = _e(t << 15 | t >>> -15, 461845907), t = _e(t << 13 | t >>> -13, 5), t = (t + 3864292196 | 0) ^ e, t = _e(t ^ t >>> 16, 2246822507), t = _e(t ^ t >>> 13, 3266489909), t = fe(t ^ t >>> 16), t
            }

            function Lr(e, t) {
                return e ^ t + 2654435769 + (e << 6) + (e >> 2) | 0
            }
            var Er = (function(e) {
                function t(e) {
                    return e == null ? xr() : kr(e) ? e : xr().withMutations(function(t) {
                        var n = w(e);
                        it(n.size), n.forEach(function(e) {
                            return t.add(e)
                        })
                    })
                }
                return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.of = function() {
                    return this(arguments)
                }, t.fromKeys = function(t) {
                    return this(N(t).keySeq())
                }, t.prototype.toString = function() {
                    return this.__toString("OrderedSet {", "}")
                }, t
            })(Yn);

            function kr(e) {
                return Jn(e) && L(e)
            }
            Er.isOrderedSet = kr;
            var Ir = Er.prototype;
            Ir[x] = !0, Ir.zip = _r.zip, Ir.zipWith = _r.zipWith, Ir.__empty = xr, Ir.__make = Tr;

            function Tr(e, t) {
                var n = Object.create(Ir);
                return n.size = e ? e.size : 0, n._map = e, n.__ownerID = t, n
            }
            var Dr;

            function xr() {
                return Dr || (Dr = Tr(Bn()))
            }
            var $r = function(t, n) {
                var e, r = function(i) {
                        var a = this;
                        if (i instanceof r) return i;
                        if (!(this instanceof r)) return new r(i);
                        if (!e) {
                            e = !0;
                            var l = Object.keys(t),
                                s = o._indices = {};
                            o._name = n, o._keys = l, o._defaultValues = t;
                            for (var u = 0; u < l.length; u++) {
                                var c = l[u];
                                s[c] = u, o[c] ? typeof console == "object" && console.warn && "" + Mr(a) + c : Ar(o, c)
                            }
                        }
                        this.__ownerID = void 0, this._values = Cn().withMutations(function(e) {
                            e.setSize(a._keys.length), N(i).forEach(function(t, n) {
                                e.set(a._indices[n], t === a._defaultValues[n] ? void 0 : t)
                            })
                        })
                    },
                    o = r.prototype = Object.create(Pr);
                return o.constructor = r, r
            };
            $r.prototype.toString = function() {
                for (var e = this, t = Mr(this) + " { ", n = this._keys, r, o = 0, a = n.length; o !== a; o++) r = n[o], t += (o ? ", " : "") + r + ": " + ct(e.get(r));
                return t + " }"
            }, $r.prototype.equals = function(t) {
                return this === t || t && this._keys === t._keys && wr(this).equals(wr(t))
            }, $r.prototype.hashCode = function() {
                return wr(this).hashCode()
            }, $r.prototype.has = function(t) {
                return Object.prototype.hasOwnProperty.call(this._indices, t)
            }, $r.prototype.get = function(t, n) {
                if (!this.has(t)) return n;
                var e = this._indices[t],
                    r = this._values.get(e);
                return r === void 0 ? this._defaultValues[t] : r
            }, $r.prototype.set = function(t, n) {
                if (this.has(t)) {
                    var e = this._values.set(this._indices[t], n === this._defaultValues[t] ? void 0 : n);
                    if (e !== this._values && !this.__ownerID) return Nr(this, e)
                }
                return this
            }, $r.prototype.remove = function(t) {
                return this.set(t)
            }, $r.prototype.clear = function() {
                var e = this._values.clear().setSize(this._keys.length);
                return this.__ownerID ? this : Nr(this, e)
            }, $r.prototype.wasAltered = function() {
                return this._values.wasAltered()
            }, $r.prototype.toSeq = function() {
                return wr(this)
            }, $r.prototype.toJS = function() {
                return Xn(this)
            }, $r.prototype.entries = function() {
                return this.__iterator(O)
            }, $r.prototype.__iterator = function(t, n) {
                return wr(this).__iterator(t, n)
            }, $r.prototype.__iterate = function(t, n) {
                return wr(this).__iterate(t, n)
            }, $r.prototype.__ensureOwner = function(t) {
                if (t === this.__ownerID) return this;
                var e = this._values.__ensureOwner(t);
                return t ? Nr(this, e, t) : (this.__ownerID = t, this._values = e, this)
            }, $r.isRecord = E, $r.getDescriptiveName = Mr;
            var Pr = $r.prototype;
            Pr[$] = !0, Pr[t] = Pr.remove, Pr.deleteIn = Pr.removeIn = vt, Pr.getIn = sr, Pr.hasIn = mr.hasIn, Pr.merge = Et, Pr.mergeWith = kt, Pr.mergeIn = Ft, Pr.mergeDeep = wt, Pr.mergeDeepWith = At, Pr.mergeDeepIn = Ot, Pr.setIn = Ct, Pr.update = Rt, Pr.updateIn = Lt, Pr.withMutations = Bt, Pr.asMutable = Wt, Pr.asImmutable = qt, Pr[q] = Pr.entries, Pr.toJSON = Pr.toObject = mr.toObject, Pr.inspect = Pr.toSource = function() {
                return this.toString()
            };

            function Nr(e, t, n) {
                var r = Object.create(Object.getPrototypeOf(e));
                return r._values = t, r.__ownerID = n, r
            }

            function Mr(e) {
                return e._name || e.constructor.name || "Record"
            }

            function wr(e) {
                return ue(e._keys.map(function(t) {
                    return [t, e.get(t)]
                }))
            }

            function Ar(e, t) {
                try {
                    Object.defineProperty(e, t, {
                        get: function() {
                            return this.get(t)
                        },
                        set: function(n) {
                            this.__ownerID || at(0, 14569), this.set(t, n)
                        }
                    })
                } catch (e) {}
            }
            var Fr = (function(e) {
                    function t(e, n) {
                        if (!(this instanceof t)) return new t(e, n);
                        if (this._value = e, this.size = n === void 0 ? 1 / 0 : Math.max(0, n), this.size === 0) {
                            if (Or) return Or;
                            Or = this
                        }
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.toString = function() {
                        return this.size === 0 ? "Repeat []" : "Repeat [ " + this._value + " " + this.size + " times ]"
                    }, t.prototype.get = function(t, n) {
                        return this.has(t) ? this._value : n
                    }, t.prototype.includes = function(t) {
                        return pe(this._value, t)
                    }, t.prototype.slice = function(n, r) {
                        var e = this.size;
                        return _(n, r, e) ? this : new t(this._value, g(r, e) - f(n, e))
                    }, t.prototype.reverse = function() {
                        return this
                    }, t.prototype.indexOf = function(t) {
                        return pe(this._value, t) ? 0 : -1
                    }, t.prototype.lastIndexOf = function(t) {
                        return pe(this._value, t) ? this.size : -1
                    }, t.prototype.__iterate = function(t, n) {
                        for (var e = this, r = this.size, o = 0; o !== r && t(e._value, n ? r - ++o : o++, e) !== !1;);
                        return o
                    }, t.prototype.__iterator = function(t, n) {
                        var e = this,
                            r = this.size,
                            o = 0;
                        return new U(function() {
                            return o === r ? H() : V(t, n ? r - ++o : o++, e._value)
                        })
                    }, t.prototype.equals = function(n) {
                        return n instanceof t ? pe(this._value, n._value) : Kn(n)
                    }, t
                })(Z),
                Or;

            function Br(e, t) {
                return Wr([], t || qr, e, "", t && t.length > 2 ? [] : void 0, {
                    "": e
                })
            }

            function Wr(e, t, n, r, o, a) {
                var i = Array.isArray(n) ? Z : st(n) ? J : null;
                if (i) {
                    if (~e.indexOf(n)) throw new TypeError("Cannot convert circular structure to Immutable");
                    e.push(n), o && r !== "" && o.push(r);
                    var l = t.call(a, r, i(n).map(function(r, a) {
                        return Wr(e, t, r, a, o, n)
                    }), o && o.slice());
                    return e.pop(), o && o.pop(), l
                }
                return n
            }

            function qr(e, t) {
                return v(t) ? t.toMap() : t.toList()
            }
            var Ur = "4.0.0-rc.9",
                Vr = {
                    version: Ur,
                    Collection: P,
                    Iterable: P,
                    Seq: Y,
                    Map: Vt,
                    OrderedMap: wn,
                    List: Cn,
                    Stack: qn,
                    Set: Yn,
                    OrderedSet: Er,
                    Record: $r,
                    Range: ar,
                    Repeat: Fr,
                    is: pe,
                    fromJS: Br,
                    hash: ge,
                    isImmutable: C,
                    isCollection: b,
                    isKeyed: v,
                    isIndexed: S,
                    isAssociative: R,
                    isOrdered: L,
                    isValueObject: k,
                    get: mt,
                    getIn: lr,
                    has: dt,
                    hasIn: ur,
                    merge: Tt,
                    mergeDeep: xt,
                    mergeWith: Dt,
                    mergeDeepWith: $t,
                    remove: _t,
                    removeIn: bt,
                    set: ft,
                    setIn: yt,
                    update: St,
                    updateIn: gt
                },
                Hr = P;
            e.default = Vr, e.version = Ur, e.Collection = P, e.Iterable = Hr, e.Seq = Y, e.Map = Vt, e.OrderedMap = wn, e.List = Cn, e.Stack = qn, e.Set = Yn, e.OrderedSet = Er, e.Record = $r, e.Range = ar, e.Repeat = Fr, e.is = pe, e.fromJS = Br, e.hash = ge, e.isImmutable = C, e.isCollection = b, e.isKeyed = v, e.isIndexed = S, e.isAssociative = R, e.isOrdered = L, e.isValueObject = k, e.get = mt, e.getIn = lr, e.has = dt, e.hasIn = ur, e.merge = Tt, e.mergeDeep = xt, e.mergeWith = Dt, e.mergeDeepWith = $t, e.remove = _t, e.removeIn = bt, e.set = ft, e.setIn = yt, e.update = St, e.updateIn = gt, Object.defineProperty(e, "__esModule", {
                value: !0
            })
        })
    }
    var c = !1;

    function d() {
        return c || (c = !0, u()), l.exports
    }

    function m(e) {
        switch (e) {
            case void 0:
                return d()
        }
    }
    a.exports = m()
}), null)
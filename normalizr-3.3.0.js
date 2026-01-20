__d("normalizr-3.3.0", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {},
        l = {
            exports: e
        };

    function s() {
        Object.defineProperty(e, "__esModule", {
            value: !0
        });

        function t(e) {
            return !!(e && typeof e.hasOwnProperty == "function" && (e.hasOwnProperty("__ownerID") || e._map && e._map.hasOwnProperty("__ownerID")))
        }

        function n(e, t, n) {
            return Object.keys(e).reduce(function(t, r) {
                var o = "" + r;
                return t.has(o) ? t.set(o, n(t.get(o), e[o])) : t
            }, t)
        }
        var r = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
                return typeof e
            } : function(e) {
                return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
            },
            o = function(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            },
            a = (function() {
                function e(e, t) {
                    for (var n = 0; n < t.length; n++) {
                        var r = t[n];
                        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
                    }
                }
                return function(t, n, r) {
                    return n && e(t.prototype, n), r && e(t, r), t
                }
            })(),
            i = Object.assign || function(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = arguments[t];
                    for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
                }
                return e
            },
            l = function(e, t) {
                if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                e.prototype = Object.create(t && t.prototype, {
                    constructor: {
                        value: e,
                        enumerable: !1,
                        writable: !0,
                        configurable: !0
                    }
                }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
            },
            s = function(e, t) {
                if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return t && (typeof t == "object" || typeof t == "function") ? t : e
            },
            u = function(n) {
                return function(e) {
                    return t(e) ? e.get(n) : e[n]
                }
            },
            c = (function() {
                function e(t) {
                    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                        r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
                    if (o(this, e), !t || typeof t != "string") throw new Error("Expected a string key for Entity, but found " + t + ".");
                    var a = r.idAttribute,
                        l = a === void 0 ? "id" : a,
                        s = r.mergeStrategy,
                        c = s === void 0 ? function(e, t) {
                            return i({}, e, t)
                        } : s,
                        d = r.processStrategy,
                        m = d === void 0 ? function(e) {
                            return i({}, e)
                        } : d;
                    this._key = t, this._getId = typeof l == "function" ? l : u(l), this._idAttribute = l, this._mergeStrategy = c, this._processStrategy = m, this.define(n)
                }
                return e.prototype.define = function(t) {
                    this.schema = Object.keys(t).reduce(function(e, n) {
                        var r, o = t[n];
                        return i({}, e, (r = {}, r[n] = o, r))
                    }, this.schema || {})
                }, e.prototype.getId = function(t, n, r) {
                    return this._getId(t, n, r)
                }, e.prototype.merge = function(t, n) {
                    return this._mergeStrategy(t, n)
                }, e.prototype.normalize = function(t, n, o, a, i) {
                    var e = this,
                        l = this._processStrategy(t, n, o);
                    return Object.keys(this.schema).forEach(function(t) {
                        if (l.hasOwnProperty(t) && r(l[t]) === "object") {
                            var n = e.schema[t];
                            l[t] = a(l[t], l, t, n, i)
                        }
                    }), i(this, l, t, n, o), this.getId(t, n, o)
                }, e.prototype.denormalize = function(r, o) {
                    var e = this;
                    return t(r) ? n(this.schema, r, o) : (Object.keys(this.schema).forEach(function(t) {
                        if (r.hasOwnProperty(t)) {
                            var n = e.schema[t];
                            r[t] = o(r[t], n)
                        }
                    }), r)
                }, a(e, [{
                    key: "key",
                    get: function() {
                        return this._key
                    }
                }, {
                    key: "idAttribute",
                    get: function() {
                        return this._idAttribute
                    }
                }]), e
            })(),
            d = (function() {
                function e(t, n) {
                    o(this, e), n && (this._schemaAttribute = typeof n == "string" ? function(e) {
                        return e[n]
                    } : n), this.define(t)
                }
                return e.prototype.define = function(t) {
                    this.schema = t
                }, e.prototype.getSchemaAttribute = function(t, n, r) {
                    return !this.isSingleSchema && this._schemaAttribute(t, n, r)
                }, e.prototype.inferSchema = function(t, n, r) {
                    if (this.isSingleSchema) return this.schema;
                    var e = this.getSchemaAttribute(t, n, r);
                    return this.schema[e]
                }, e.prototype.normalizeValue = function(t, n, r, o, a) {
                    var e = this.inferSchema(t, n, r);
                    if (!e) return t;
                    var i = o(t, n, r, e, a);
                    return this.isSingleSchema || i === void 0 || i === null ? i : {
                        id: i,
                        schema: this.getSchemaAttribute(t, n, r)
                    }
                }, e.prototype.denormalizeValue = function(n, r) {
                    var e = t(n) ? n.get("schema") : n.schema;
                    if (!this.isSingleSchema && !e) return n;
                    var o = t(n) ? n.get("id") : n.id,
                        a = this.isSingleSchema ? this.schema : this.schema[e];
                    return r(o || n, a)
                }, a(e, [{
                    key: "isSingleSchema",
                    get: function() {
                        return !this._schemaAttribute
                    }
                }]), e
            })(),
            m = (function(e) {
                l(t, e);

                function t(n, r) {
                    if (o(this, t), !r) throw new Error('Expected option "schemaAttribute" not found on UnionSchema.');
                    return s(this, e.call(this, n, r))
                }
                return t.prototype.normalize = function(t, n, r, o, a) {
                    return this.normalizeValue(t, n, r, o, a)
                }, t.prototype.denormalize = function(t, n) {
                    return this.denormalizeValue(t, n)
                }, t
            })(d),
            p = (function(e) {
                l(t, e);

                function t() {
                    return o(this, t), s(this, e.apply(this, arguments))
                }
                return t.prototype.normalize = function(t, n, r, o, a) {
                    var e = this;
                    return Object.keys(t).reduce(function(n, r, l) {
                        var s, u = t[r];
                        return u != null ? i({}, n, (s = {}, s[r] = e.normalizeValue(u, t, r, o, a), s)) : n
                    }, {})
                }, t.prototype.denormalize = function(t, n) {
                    var e = this;
                    return Object.keys(t).reduce(function(r, o) {
                        var a, l = t[o];
                        return i({}, r, (a = {}, a[o] = e.denormalizeValue(l, n), a))
                    }, {})
                }, t
            })(d),
            _ = function(t) {
                var e = Array.isArray(t);
                if (e && t.length > 1) throw new Error("Expected schema definition to be a single schema, but found " + t.length + ".");
                return t[0]
            },
            f = function(t) {
                return Array.isArray(t) ? t : Object.keys(t).map(function(e) {
                    return t[e]
                })
            },
            g = function(t, n, r, o, a, i) {
                t = _(t);
                var e = f(n);
                return e.map(function(e, n) {
                    return a(e, r, o, t, i)
                })
            },
            h = function(t, n, r) {
                return t = _(t), n && n.map ? n.map(function(e) {
                    return r(e, t)
                }) : n
            },
            y = (function(e) {
                l(t, e);

                function t() {
                    return o(this, t), s(this, e.apply(this, arguments))
                }
                return t.prototype.normalize = function(t, n, r, o, a) {
                    var e = this,
                        i = f(t);
                    return i.map(function(t, i) {
                        return e.normalizeValue(t, n, r, o, a)
                    }).filter(function(e) {
                        return e != null
                    })
                }, t.prototype.denormalize = function(t, n) {
                    var e = this;
                    return t && t.map ? t.map(function(t) {
                        return e.denormalizeValue(t, n)
                    }) : t
                }, t
            })(d),
            C = function(t, n, r, o, a, l) {
                var e = i({}, n);
                return Object.keys(t).forEach(function(r) {
                    var o = t[r],
                        i = a(n[r], n, r, o, l);
                    i == null ? delete e[r] : e[r] = i
                }), e
            },
            b = function(r, o, a) {
                if (t(o)) return n(r, o, a);
                var e = i({}, o);
                return Object.keys(r).forEach(function(t) {
                    e[t] && (e[t] = a(e[t], r[t]))
                }), e
            },
            v = (function() {
                function e(t) {
                    o(this, e), this.define(t)
                }
                return e.prototype.define = function(t) {
                    this.schema = Object.keys(t).reduce(function(e, n) {
                        var r, o = t[n];
                        return i({}, e, (r = {}, r[n] = o, r))
                    }, this.schema || {})
                }, e.prototype.normalize = function() {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return C.apply(void 0, [this.schema].concat(t))
                }, e.prototype.denormalize = function() {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return b.apply(void 0, [this.schema].concat(t))
                }, e
            })(),
            S = function e(t, n, o, a, i) {
                if ((typeof t == "undefined" ? "undefined" : r(t)) !== "object" || !t) return t;
                if ((typeof a == "undefined" ? "undefined" : r(a)) === "object" && (!a.normalize || typeof a.normalize != "function")) {
                    var l = Array.isArray(a) ? g : C;
                    return l(a, t, n, o, e, i)
                }
                return a.normalize(t, n, o, e, i)
            },
            R = function(t) {
                return function(e, n, r, o, a) {
                    var i = e.key,
                        l = e.getId(r, o, a);
                    i in t || (t[i] = {});
                    var s = t[i][l];
                    s ? t[i][l] = e.merge(s, n) : t[i][l] = n
                }
            },
            L = {
                Array: y,
                Entity: c,
                Object: v,
                Union: m,
                Values: p
            },
            E = function(t, n) {
                if (!t || (typeof t == "undefined" ? "undefined" : r(t)) !== "object") throw new Error('Unexpected input given to normalize. Expected type to be "object", found "' + (typeof t == "undefined" ? "undefined" : r(t)) + '".');
                var e = {},
                    o = R(e),
                    a = S(t, t, null, n, o);
                return {
                    entities: e,
                    result: a
                }
            },
            k = function(n, o, a, l, s) {
                var e = l(n, o);
                if ((typeof e == "undefined" ? "undefined" : r(e)) !== "object" || e === null) return e;
                if (s[o.key] || (s[o.key] = {}), !s[o.key][n]) {
                    var u = t(e) ? e : i({}, e);
                    s[o.key][n] = u, s[o.key][n] = o.denormalize(u, a)
                }
                return s[o.key][n]
            },
            I = function(t) {
                var e = {},
                    n = T(t);
                return function t(o, a) {
                    if ((typeof a == "undefined" ? "undefined" : r(a)) === "object" && (!a.denormalize || typeof a.denormalize != "function")) {
                        var i = Array.isArray(a) ? h : b;
                        return i(a, o, t)
                    }
                    return o == null ? o : a instanceof c ? k(o, a, t, n, e) : a.denormalize(o, t)
                }
            },
            T = function(n) {
                var e = t(n);
                return function(t, o) {
                    var a = o.key;
                    return (typeof t == "undefined" ? "undefined" : r(t)) === "object" ? t : e ? n.getIn([a, t.toString()]) : n[a][t]
                }
            },
            D = function(t, n, r) {
                if (typeof t != "undefined") return I(r)(t, n)
            };
        e.schema = L, e.normalize = E, e.denormalize = D
    }
    var u = !1;

    function c() {
        return u || (u = !0, s()), l.exports
    }

    function d(e) {
        switch (e) {
            case void 0:
                return c()
        }
    }
    a.exports = d
}), null)
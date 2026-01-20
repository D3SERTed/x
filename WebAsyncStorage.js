__d("WebAsyncStorage", ["Deferred", "Promise", "err", "mergeDeepInto", "mergeHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = typeof window != "undefined" ? window : self,
        u = s.indexedDB,
        c = 1,
        d = "data",
        m = !1,
        p, _ = Date.now(),
        f = new(r("Deferred")),
        g = 3;

    function h() {
        var e = u.open("AsyncStorage", c);
        e.onerror = function(t) {
            var n, r = (n = e.error) != null ? n : new Error("Failed to open AsyncStorage IndexedDB instance.");
            if (r.name === "UnknownError" && g > 0) return g--, h();
            f.reject(r)
        }, e.onsuccess = function(e) {
            p = e.target.result, f.resolve({
                db: p
            }), p.onerror = function(e) {
                var t = new Error("AsyncStorage error: " + e.target.error.message);
                t.message, f.reject(t)
            }
        }, e.onupgradeneeded = function(e) {
            var t = e.currentTarget.result;
            t.objectStoreNames && t.objectStoreNames.contains(d) || t.createObjectStore(d, {
                keyPath: "key"
            })
        }
    }
    u && h();

    function y(e, t) {
        if (p) try {
            e()
        } catch (e) {
            t && t(e)
        } else f.getPromise().then(function() {
            m && "" + (Date.now() - _), y(e, t)
        }, function(e) {
            t && t(e)
        })
    }
    var C = {
            setItem: function(t, n, r) {
                this.multiSet([
                    [t, n]
                ], function(e) {
                    r(e && e[0] || null)
                })
            },
            getItem: function(t, n) {
                this.multiGet([t], function(e, t) {
                    var r = t !== void 0 && t[0] !== void 0 && t[0][1] !== void 0 ? t[0][1] : null;
                    n(e && e[0] || null, r)
                })
            },
            removeItem: function(t, n) {
                this.multiRemove([t], function(e) {
                    n(e && e[0] || null)
                })
            },
            getOrSetItem: function(t, n, r) {
                this.multiGetOrSet([
                    [t, n]
                ], function(e, t) {
                    var n = t !== void 0 && t[0] !== void 0 && t[0][1] !== void 0 ? t[0][1] : null;
                    r(e && e[0] || null, n)
                })
            },
            upsertAndSaveAtomic: function(t, n, r) {
                var e = null;
                this._multiOp([t], "readwrite", function(t) {
                    return r(t, e)
                }, function(e) {
                    return e
                }, function(t, r, o) {
                    if (r && t === r.key) {
                        var a = n(r.value.value);
                        if (a != null) {
                            var i = r.value;
                            i.value = a, e = a, r.update(i)
                        }
                    } else {
                        var l = n(null);
                        l != null && (e = l, o.push([t, l]))
                    }
                })
            },
            multiGet: function(t, n) {
                var e = [];
                this._multiOp(t, "readonly", function(t) {
                    return n(t, e)
                }, function(e) {
                    return e
                }, function(t, n, r) {
                    n && t === n.key ? (m && "" + t, e.push([t, n.value.value])) : e.push([t, null])
                })
            },
            multiSet: function(t, n) {
                if (this._persistentWritesDisabled) {
                    n(new Array(t.length).fill("writes disabled"));
                    return
                }
                this._multiOp(t, "readwrite", n, function(e) {
                    return e[0]
                }, function(e, t, n) {
                    if (t && e[0] === t.key) {
                        var r = t.value;
                        r.value = e[1], m && "" + t.key + r.value, t.update(r)
                    } else n.push(e)
                })
            },
            multiGetOrSet: function(t, n) {
                if (this._persistentWritesDisabled) {
                    n(new Array(t.length).fill("writes disabled"));
                    return
                }
                var e = [];
                this._multiOp(t, "readwrite", function(t) {
                    return n(t, e)
                }, function(e) {
                    return e[0]
                }, function(t, n, r) {
                    n && t[0] === n.key ? (e.push([t, n.value.value]), m && "" + n.key) : r.push(t)
                })
            },
            multiMerge: function(t, n) {
                this._multiOp(t, "readwrite", n, function(e) {
                    return e[0]
                }, function(e, t, n) {
                    if (t && e[0] === t.key) {
                        var o = t.value,
                            a = JSON.parse(o.value);
                        r("mergeDeepInto")(a, JSON.parse(e[1]), r("mergeHelpers").ArrayStrategies.Clobber), m && "" + e[0] + e[1] + o.value + JSON.stringify(a), o.value = JSON.stringify(a), t.update(o)
                    } else m && "" + e[0], n.push(e)
                })
            },
            multiRemove: function(t, n) {
                this._multiOp(t, "readwrite", n, function(e) {
                    return e
                }, function(e, t, n) {
                    t && e === t.key && (m && "" + t.value, t.delete())
                })
            },
            getAllKeys: function(t) {
                y(function() {
                    var e = p.transaction([d], "readonly"),
                        n = e.objectStore(d).openCursor(),
                        r = [];
                    n.onsuccess = function(e) {
                        var n = e.target.result;
                        if (!n) {
                            t(null, r);
                            return
                        }
                        r.push(n.key), n.continue()
                    }
                }, function(e) {
                    return t(null, [])
                })
            },
            clear: function(t) {
                y(function() {
                    var e = p.transaction([d], "readwrite"),
                        n = e.objectStore(d).openCursor();
                    n.onsuccess = function(e) {
                        var n = e.target.result;
                        if (!n) {
                            t(null);
                            return
                        }
                        n.delete(), n.continue()
                    }
                }, function(e) {
                    return t(null)
                })
            },
            _multiOp: function(t, n, r, o, a) {
                y(function() {
                    var e = !1,
                        i = t.slice().sort(function(t, n) {
                            var a = o(t),
                                i = o(n);
                            if (a === i) {
                                var l = new Error("AsyncStorage._multiOp cannot process duplicate keys.");
                                return l.message, r && r([l]), e = !0, 0
                            }
                            return a < i ? -1 : 1
                        });
                    if (e) return;
                    var l = p.transaction([d], n),
                        s = l.objectStore(d).openCursor(),
                        u = [],
                        c = 0;
                    s.onsuccess = function(e) {
                        var t = e.target.result;
                        if (!t) {
                            for (; c < i.length;) a(i[c], t, u), c++;
                            _();
                            return
                        }
                        var n = t.key;
                        for (m && "" + n; o(i[c]) <= n;)
                            if (m && "" + i[c], a(i[c], t, u), c++, c === i.length) {
                                _();
                                return
                            } var r = o(i[c]);
                        t.continue(r)
                    };

                    function _() {
                        var e = l.objectStore(d);
                        u.forEach(function(t) {
                            m && "" + t[0] + t[1], e.add({
                                key: t[0],
                                value: t[1]
                            })
                        })
                    }
                    l.oncomplete = function() {
                        r && r(null)
                    }, l.onerror = function(e) {
                        var t = new Error("IndexedDB error: " + e.target.error.message);
                        "" + t.message + t.stack, r && r([t])
                    }
                }, function(e) {
                    r && r([e])
                })
            },
            _persistentWritesDisabled: !1,
            disablePersistentWrites: function() {
                this._persistentWritesDisabled = !0
            },
            isOpenPromiseSettled: function() {
                return f.isSettled()
            },
            isOperational: function() {
                return u == null ? (e || (e = n("Promise"))).resolve({
                    success: !1,
                    error: r("err")("IDB interface not available")
                }) : f.getPromise().then(function() {
                    return {
                        success: !0
                    }
                }).catch(function(e) {
                    return {
                        success: !1,
                        error: e
                    }
                })
            }
        },
        b = C;
    l.default = b
}), 98)
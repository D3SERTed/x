__d("LSGetCurrentTokenPoolState", ["LSArrayGetObjectAt", "LSRemoveBlindedTokens", "LSRemoveUsedTokens"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(n) {
                return r[0] = t.i64.of_float(Date.now()), r[1] = t.createArray(), t.count(t.filter(t.db.table(307).fetch(), function(t) {
                    return t.projectName === e[0]
                })).then(function(e) {
                    return r[2] = e
                })
            }, function(n) {
                return t.forEach(t.filter(t.db.table(307).fetch(), function(t) {
                    return t.projectName === e[0]
                }), function(e) {
                    var n = e.item;
                    return r[7] = n.configId, t.i64.gt(r[0], n.expirationTimestampMs) ? t.forEach(t.db.table(307).fetch([
                        [
                            [r[7]]
                        ]
                    ]), function(e) {
                        return e.delete()
                    }) : t.resolve(r[8] = (r[1].push(r[7]), r[1]))
                })
            }, function(e) {
                return t.storedProcedure(n("LSRemoveUsedTokens"))
            }, function(e) {
                return r[3] = t.i64.cast([0, 0]), r[4] = t.i64.of_int32(r[1].length), t.i64.gt(r[4], t.i64.cast([0, 0])) ? t.loopAsync(r[4], function(e) {
                    return r[7] = e, t.sequence([function(e) {
                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[1], r[7]).then(function(e) {
                            var t;
                            return t = e, r[8] = t[0], r[9] = t[1], t
                        })
                    }, function(e) {
                        return t.count(t.filter(t.db.table(309).fetch(), function(e) {
                            return e.configId === r[8]
                        })).then(function(e) {
                            return r[10] = e
                        })
                    }, function(e) {
                        return r[3] = t.i64.add(r[10], r[3]), t.storedProcedure(n("LSRemoveBlindedTokens"), r[8])
                    }])
                }) : t.resolve()
            }, function(e) {
                var n;
                return t.i64.gt(r[2], t.i64.cast([0, 0])) ? (r[7] = t.i64.of_int32(r[1].length), r[5] = t.i64.ge(r[7], t.i64.cast([0, 1]))) : r[5] = void 0, r[5] !== void 0 ? (r[5] ? (t.i64.gt(r[3], t.i64.cast([0, 0])) ? r[8] = t.i64.cast([0, 3]) : r[8] = t.i64.cast([0, 2]), r[7] = r[8]) : r[7] = t.i64.cast([0, 1]), r[6] = r[7]) : r[6] = t.i64.cast([0, 0]), n = [r[6], r[3]], o[0] = n[0], o[1] = n[1]
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSAnonymousCredentialsGetCurrentTokenPoolStateStoredProcedure", e.__tables__ = ["secure_acs_configurations", "secure_acs_tokens"], a.exports = e
}), null)
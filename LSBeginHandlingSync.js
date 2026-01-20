__d("LSBeginHandlingSync", ["LSBeginHandlingSyncForSyncGroup"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(o) {
                return r[0] = t.createArray(), t.forEach(t.db.table(1).fetch(), function(o) {
                    var a = o.item;
                    return t.sequence([function(o) {
                        return t.storedProcedure(n("LSBeginHandlingSyncForSyncGroup"), a.groupId, e[0]).then(function(e) {
                            var t;
                            return t = e, r[1] = t[0], t
                        })
                    }, function(e) {
                        return r[2] = (r[0].push(r[1]), r[0])
                    }])
                })
            }, function(e) {
                return o[0] = r[0]
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSCoreBeginHandlingSyncStoredProcedure", e.__tables__ = ["sync_groups"], a.exports = e
}), null)
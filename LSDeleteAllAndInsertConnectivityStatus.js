__d("LSDeleteAllAndInsertConnectivityStatus", ["LSTruncateTableAndSetShowError"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(o) {
            return t.sequence([function(e) {
                return t.forEach(t.db.table(114).fetch(), function(e) {
                    return e.delete()
                })
            }, function(n) {
                return r[0] = t.i64.of_float(Date.now()), t.db.table(114).add({
                    statusId: void 0,
                    timestampMs: r[0],
                    internetConnectionState: e[0]
                })
            }, function(r) {
                return t.storedProcedure(n("LSTruncateTableAndSetShowError"), t.i64.neq(e[0], t.i64.cast([0, 1])))
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSConnectivityDeleteAllAndInsertConnectivityStatusStoredProcedure", e.__tables__ = ["connectivity_status"], a.exports = e
}), null)
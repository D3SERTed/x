__d("LSTruncateTableAndSetShowError", [], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            n = [],
            r = [];
        return t.sequence([function(r) {
            return t.sequence([function(e) {
                return t.forEach(t.db.table(115).fetch(), function(e) {
                    return e.delete()
                })
            }, function(r) {
                return n[0] = t.i64.of_float(Date.now()), t.db.table(115).add({
                    statusId: t.i64.cast([0, 0]),
                    timestampMs: n[0],
                    errorShouldBeShown: e[0]
                })
            }])
        }, function(e) {
            return t.resolve(r)
        }])
    }
    e.__sproc_name__ = "LSConnectivityTruncateTableAndSetShowErrorStoredProcedure", e.__tables__ = ["user_visible_network_connectivity_error"], a.exports = e
}), null)
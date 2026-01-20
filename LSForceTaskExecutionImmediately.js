__d("LSForceTaskExecutionImmediately", [], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            n = [],
            r = [];
        return t.sequence([function(r) {
            return t.db.table(2).fetch([
                [
                    [e[0]]
                ]
            ]).next().then(function(r, o) {
                var a = r.done,
                    i = r.value;
                return a ? 0 : (o = i.item, n[1] = t.i64.of_float(Date.now()), t.i64.lt(n[1], o.minTimeToSyncTimestampMs) ? t.forEach(t.db.table(2).fetch([
                    [
                        [e[0]]
                    ]
                ]), function(e) {
                    var n = e.update,
                        r = e.item;
                    return n({
                        minTimeToSyncTimestampMs: t.i64.cast([0, 0]),
                        failureCount: t.i64.add(r.failureCount, t.i64.cast([0, 1]))
                    })
                }) : t.resolve())
            })
        }, function(e) {
            return t.resolve(r)
        }])
    }
    e.__sproc_name__ = "LSCoreForceTaskExecutionImmediatelyStoredProcedure", e.__tables__ = ["pending_tasks"], a.exports = e
}), null)
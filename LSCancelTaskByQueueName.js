__d("LSCancelTaskByQueueName", [], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            n = [],
            r = [];
        return t.sequence([function(r) {
            return t.forEach(t.filter(t.db.table(2).fetch([
                [
                    [e[0]]
                ], "queueNameTaskId"
            ]), function(n) {
                return n.queueName === e[0] && n.context === t.i64.to_string(e[1])
            }), function(e) {
                var r = e.item;
                return t.sequence([function(e) {
                    return n[0] = r.taskDispatchPriority, t.forEach(t.filter(t.db.table(2).fetch([
                        [
                            [r.taskId]
                        ]
                    ]), function(e) {
                        return t.i64.eq(e.taskId, r.taskId) && e.queueName === r.queueName
                    }), function(e) {
                        return e.delete()
                    })
                }, function(e) {
                    return t.i64.eq(n[0], t.i64.cast([0, 1e3])) || t.i64.eq(n[0], t.i64.cast([0, 2e3])) ? n[1] = t.i64.cast([0, 734739218]) : n[1] = t.i64.cast([0, 734737036])
                }])
            })
        }, function(e) {
            return t.resolve(r)
        }])
    }
    e.__sproc_name__ = "LSCoreCancelTaskByQueueNameStoredProcedure", e.__tables__ = ["pending_tasks"], a.exports = e
}), null)
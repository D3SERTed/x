__d("LSIssueNewFireAndForgetTask", [], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            n = [],
            r = [];
        return t.sequence([function(r) {
            return t.sequence([function(r) {
                return n[1] = t.i64.to_string(e[1]), n[0] = t.i64.of_float(Date.now()), t.db.table(5).add({
                    taskId: void 0,
                    queueName: e[0],
                    context: n[1],
                    taskValue: e[2],
                    enqueueTimestampMs: n[0]
                })
            }, function(r) {
                return t.filter(t.db.table(5).fetchDesc(), function(t) {
                    return t.queueName === e[0] && t.context === n[1] && t.taskValue === e[2]
                }).next().then(function(e, r) {
                    var o = e.done,
                        a = e.value;
                    return o ? n[2] = t.i64.cast([-1, 4294967295]) : (r = a.item, n[2] = r.taskId)
                })
            }])
        }, function(e) {
            return t.resolve(r)
        }])
    }
    e.__sproc_name__ = "LSCoreIssueNewFireAndForgetTaskStoredProcedure", e.__tables__ = ["pending_fire_and_forget_tasks"], a.exports = e
}), null)
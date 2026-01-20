__d("LSBeginHandlingFireForgetTasksForQueue", [], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            n = [],
            r = [];
        return t.sequence([function(o) {
            return t.sequence([function(r) {
                return n[0] = t.createArray(), t.forEach(t.filter(t.db.table(5).fetch(), function(t) {
                    return t.queueName === e[0]
                }), function(e) {
                    var r = e.item;
                    return n[3] = new t.Map, n[3].set("label", r.context), n[3].set("payload", r.taskValue), n[3].set("queue_name", r.queueName), n[3].set("task_id", r.taskId), n[3].set("failure_count", t.i64.eq(t.i64.cast([0, 0]), t.i64.cast([0, 0])) ? void 0 : t.i64.cast([0, 0])), n[4] = (n[0].push(n[3]), n[0])
                })
            }, function(o) {
                return n[1] = new t.Map, n[1].set("tasks", n[0]), n[1].set("epoch_id", void 0), n[2] = new t.Map, n[2].set("queue_name", e[0]), n[2].set("next_sync_ms", void 0), n[2].set("work_item_type", t.i64.cast([0, 5])), n[2].set("network_payload", n[1]), n[2].set("http_url_override", void 0), n[2].set("skip_realtime_gateway", !1), r[0] = n[2]
            }])
        }, function(e) {
            return t.resolve(r)
        }])
    }
    e.__sproc_name__ = "LSCoreBeginHandlingFireForgetTasksForQueueStoredProcedure", e.__tables__ = ["pending_fire_and_forget_tasks"], a.exports = e
}), null)
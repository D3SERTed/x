__d("LSTaskSerializerRemoveThread", [], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            n = [],
            r = [];
        return t.sequence([function(o) {
            return t.sequence([function(r) {
                return t.db.table(32).fetch([
                    [
                        [e[0]]
                    ]
                ]).next().then(function(r, o) {
                    var a, i, l, s, u = r.done,
                        c = r.value;
                    return u ? (n[4] = t.createArray(), n[5] = (n[4].push("TaskSerializerRemoveThreadV2: Task ID not found"), n[4]), n[6] = (n[4].push(e[0]), n[4]), n[7] = t.toJSON(n[4]), (function(e) {
                        t.logger(e).mustfix(e)
                    })(n[7]), a = [void 0, void 0, void 0], n[0] = a[0], n[1] = a[1], n[2] = a[2]) : (o = c.item, n[7] = o.removeType, t.i64.neq(n[7], void 0) ? (n[8] = new t.Map, n[8].set("thread_key", o.threadKey), n[8].set("remove_type", n[7]), n[8].set("sync_group", o.syncGroup == null ? t.i64.cast([0, 1]) : o.syncGroup), n[9] = t.toJSON(n[8]), i = [n[9], t.i64.cast([0, 146]), void 0], n[4] = i[0], n[5] = i[1], n[6] = i[2]) : (l = [void 0, void 0, void 0], n[4] = l[0], n[5] = l[1], n[6] = l[2]), s = [n[4], n[5], n[6]], n[0] = s[0], n[1] = s[1], n[2] = s[2])
                })
            }, function(e) {
                var t;
                return t = [n[0], n[1]], r[0] = t[0], r[1] = t[1], t
            }])
        }, function(e) {
            return t.resolve(r)
        }])
    }
    e.__sproc_name__ = "LSMailboxTaskSerializerRemoveThreadStoredProcedure", e.__tables__ = ["threads_optimistic_context"], a.exports = e
}), null)
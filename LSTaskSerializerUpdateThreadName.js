__d("LSTaskSerializerUpdateThreadName", [], (function(t, n, r, o, a, i) {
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
                    var a, i = r.done,
                        l = r.value;
                    return i ? (n[4] = t.createArray(), n[5] = (n[4].push("taskSerializerUpdateThreadName: Task ID not found"), n[4]), n[6] = (n[4].push(e[0]), n[4]), n[7] = t.toJSON(n[4]), (function(e) {
                        t.logger(e).mustfix(e)
                    })(n[7]), a = [void 0, void 0, void 0], n[0] = a[0], n[1] = a[1], n[2] = a[2]) : (o = l.item, t.sequence([function(e) {
                        return n[8] = o.threadKey, t.db.table(9).fetch([
                            [
                                [n[8]]
                            ]
                        ]).next().then(function(e, r) {
                            var o, a = e.done,
                                i = e.value;
                            return a ? (n[9] = t.createArray(), n[10] = (n[9].push("taskSerializerUpdateThreadName: Thread not found"), n[9]), n[11] = (n[9].push(n[8]), n[9]), n[12] = t.toJSON(n[9]), (function(e) {
                                t.logger(e).mustfix(e)
                            })(n[12]), o = [void 0, void 0, void 0], n[4] = o[0], n[5] = o[1], n[6] = o[2]) : (r = i.item, t.sequence([function(e) {
                                return t.db.table(9).fetch([
                                    [
                                        [n[8]]
                                    ]
                                ]).next().then(function(e, r) {
                                    var o = e.done,
                                        a = e.value;
                                    return o ? n[9] = t.i64.cast([0, 1]) : (r = a.item, n[14] = r.syncGroup, t.i64.neq(n[14], void 0) ? n[13] = n[14] : n[13] = t.i64.cast([0, 1]), n[9] = n[13])
                                })
                            }, function(e) {
                                var o;
                                return n[11] = new t.Map, n[11].set("thread_key", n[8]), n[11].set("thread_name", r.threadName == null ? "" : r.threadName), n[11].set("sync_group", n[9]), n[12] = t.toJSON(n[11]), o = [n[12], t.i64.cast([0, 32]), void 0], n[4] = o[0], n[5] = o[1], n[6] = o[2]
                            }]))
                        })
                    }, function(e) {
                        var t;
                        return t = [n[4], n[5], n[6]], n[0] = t[0], n[1] = t[1], n[2] = t[2], t
                    }]))
                })
            }, function(e) {
                var t;
                return t = [n[0], n[1], n[2]], r[0] = t[0], r[1] = t[1], r[2] = t[2], t
            }])
        }, function(e) {
            return t.resolve(r)
        }])
    }
    e.__sproc_name__ = "LSMailboxTaskSerializerUpdateThreadNameStoredProcedure", e.__tables__ = ["threads_optimistic_context", "threads"], a.exports = e
}), null)
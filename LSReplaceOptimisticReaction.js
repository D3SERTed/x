__d("LSReplaceOptimisticReaction", [], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            n = [],
            r = [];
        return t.sequence([function(n) {
            return t.forEach(t.filter(t.db.table(8).fetch([
                [
                    [e[0], e[2], e[1]]
                ]
            ]), function(n) {
                return t.i64.eq(n.threadKey, e[0]) && n.messageId === e[2] && t.i64.eq(n.actorId, e[1]) && t.i64.eq(t.i64.cast([0, 0]), t.i64.cast([0, 0])) && t.i64.le(n.authorityLevel, t.i64.cast([0, 20]))
            }), function(e) {
                var n = e.update,
                    r = e.item;
                return n({
                    authorityLevel: t.i64.cast([0, 60])
                })
            })
        }, function(e) {
            return t.resolve(r)
        }])
    }
    e.__sproc_name__ = "LSMailboxReplaceOptimisticReactionStoredProcedure", e.__tables__ = ["reactions"], a.exports = e
}), null)
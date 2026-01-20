__d("LSUpsertReaction", [], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            n = [],
            r = [];
        return t.sequence([function(n) {
            return t.db.table(8).put({
                threadKey: e[0],
                messageId: e[2],
                actorId: e[3],
                timestampMs: e[1],
                reaction: e[4],
                authorityLevel: e[5],
                reactionCreationTimestampMs: e[6]
            })
        }, function(e) {
            return t.resolve(r)
        }])
    }
    e.__sproc_name__ = "LSMailboxUpsertReactionStoredProcedure", e.__tables__ = ["reactions"], a.exports = e
}), null)
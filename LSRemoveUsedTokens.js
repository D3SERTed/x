__d("LSRemoveUsedTokens", [], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            n = [],
            r = [];
        return t.sequence([function(e) {
            return t.forEach(t.filter(t.db.table(309).fetch(), function(e) {
                return t.i64.le(e.redeemLimit, t.i64.cast([0, 0]))
            }), function(e) {
                return e.delete()
            })
        }, function(e) {
            return t.resolve(r)
        }])
    }
    e.__sproc_name__ = "LSAnonymousCredentialsRemoveUsedTokensStoredProcedure", e.__tables__ = ["secure_acs_tokens"], a.exports = e
}), null)
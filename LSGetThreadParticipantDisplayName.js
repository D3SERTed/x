__d("LSGetThreadParticipantDisplayName", ["LSGetIfViewerIsWorkplaceUser", "LSLocalize"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(e) {
                return t.storedProcedure(n("LSGetIfViewerIsWorkplaceUser")).then(function(e) {
                    var t;
                    return t = e, r[0] = t[0], t
                })
            }, function(o) {
                return r[0] ? t.sequence([function(o) {
                    return t.filter(t.db.table(7).fetch([
                        [
                            [e[1]]
                        ]
                    ]), function(n) {
                        return t.i64.eq(n.id, e[1]) && t.i64.eq(t.i64.cast([0, 1]), t.i64.cast([0, 1]))
                    }).next().then(function(e, o) {
                        var a = e.done,
                            i = e.value;
                        return a ? t.sequence([function(e) {
                            return n("LSLocalize").localizeV2Async(t.i64.cast([0, 2352696798]), void 0).then(function(e) {
                                return r[4] = e
                            })
                        }, function(e) {
                            return r[2] = r[4]
                        }]) : (o = i.item, r[2] = o.name)
                    })
                }, function(e) {
                    return r[1] = r[2]
                }]) : t.sequence([function(n) {
                    return t.filter(t.db.table(14).fetch([
                        [
                            [e[0], e[1]]
                        ]
                    ]), function(n) {
                        return t.i64.eq(n.threadKey, e[0]) && t.i64.eq(t.i64.cast([0, 0]), t.i64.cast([0, 0])) && t.i64.eq(n.contactId, e[1])
                    }).next().then(function(e, t) {
                        var n = e.done,
                            o = e.value;
                        return n ? r[2] = void 0 : (t = o.item, r[2] = t.nickname)
                    })
                }, function(o) {
                    return t.filter(t.db.table(7).fetch([
                        [
                            [e[1]]
                        ]
                    ]), function(n) {
                        return t.i64.eq(n.id, e[1]) && t.i64.eq(t.i64.cast([0, 1]), t.i64.cast([0, 1]))
                    }).next().then(function(e, o) {
                        var a = e.done,
                            i = e.value;
                        return a ? t.sequence([function(e) {
                            return r[6] = t.i64.cast([-1, 4294967295]), n("LSLocalize").localizeV2Async(t.i64.cast([0, 14617150]), void 0).then(function(e) {
                                return r[7] = e
                            })
                        }, function(e) {
                            return r[4] = r[7]
                        }]) : (o = i.item, r[4] = o.firstName == null ? o.name : o.firstName)
                    })
                }, function(e) {
                    return r[1] = r[2] == null ? r[4] : r[2]
                }])
            }, function(e) {
                return o[0] = r[1]
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSMailboxGetThreadParticipantDisplayNameStoredProcedure", e.__tables__ = ["contacts", "participants"], a.exports = e
}), null)
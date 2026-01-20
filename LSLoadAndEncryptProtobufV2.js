__d("LSLoadAndEncryptProtobufV2", ["LSLoadAndEncryptProtobufWithInputsV2", "LSLogMebClientEvent.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(o) {
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][loadAndEncryptProtobufV2] Beginning execution."), r[1] = t.i64.of_float(Date.now()), t.filter(t.db.table(305).fetch(), function(n) {
                    return t.i64.eq(n.pendingBackupTaskId, e[0])
                }).next().then(function(o, a) {
                    var i, l = o.done,
                        s = o.value;
                    return l ? ((function(e) {
                        t.logger(e).info(e)
                    })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufV2StoredProcedure] Returning error PROTOBUF_CONTEXT_ROW_NOT_FOUND"), r[11] = new t.Map, r[11].set("error_code", t.i64.cast([0, 67])), r[11].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufV2StoredProcedure"), r[11].set("error_message", ""), i = [void 0, r[11]], r[2] = i[0], r[3] = i[1]) : (a = s.item, t.sequence([function(o) {
                        return t.storedProcedure(n("LSLoadAndEncryptProtobufWithInputsV2"), a.backupAction, e[2], a.toplevelOfflineThreadingId, a.supplementalKey, a.messageTimestampMs, e[1]).then(function(e) {
                            var t;
                            return t = e, r[11] = t[0], r[12] = t[1], t
                        })
                    }, function(e) {
                        var t;
                        return t = [r[11], r[12]], r[2] = t[0], r[3] = t[1], t
                    }]))
                })
            }, function(e) {
                return r[5] = t.i64.of_float(Date.now()), r[6] = t.i64.random(), r[8] = "Finishing execution. Execution time: ", r[9] = t.i64.to_string(t.i64.sub(r[5], r[0])), r[10] = " ms", r[7] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][loadAndEncryptProtobufV2] ", r[7], r[8], r[7], r[9], r[7], r[10]].join("")), t.i64.eq(t.i64.mod_(r[6], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[11] = ",", r[12] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "loadAndEncryptProtobufV2", [r[8], r[11], r[9], r[11], r[10]].join(""), r[12], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var t;
                return t = [r[2], r[3]], o[0] = t[0], o[1] = t[1], t
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsLoadAndEncryptProtobufV2StoredProcedure", e.__tables__ = ["pending_protobuf_backups_context"], a.exports = e
}), null)
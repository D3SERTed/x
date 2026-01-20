__d("LSTaskSerializerEncryptedBackupsUpload", ["LSArrayGetObjectAt", "LSLogMebClientEvent.nop", "LSSerializeBackupPayloadV2"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(n) {
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][taskSerializerEncryptedBackupsUpload] Beginning execution."), r[1] = t.i64.of_float(Date.now()), t.forEach(t.db.table(177).fetch([
                    [
                        [e[0]]
                    ], "fk_pending_tasks"
                ]), function(e) {
                    var n = e.update,
                        r = e.item;
                    return n({
                        backupStatus: t.i64.cast([0, 2])
                    })
                })
            }, function(o) {
                return t.storedProcedure(n("LSSerializeBackupPayloadV2"), e[0]).then(function(e) {
                    var t;
                    return t = e, r[2] = t[0], r[3] = t[1], r[4] = t[2], r[5] = t[3], t
                })
            }, function(e) {
                return r[6] = t.createArray(), r[7] = t.i64.of_int32(r[5].length), t.i64.gt(r[7], t.i64.cast([0, 0])) ? t.loopAsync(r[7], function(e) {
                    return r[23] = e, t.sequence([function(e) {
                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[5], r[23]).then(function(e) {
                            var t;
                            return t = e, r[24] = t[0], r[25] = t[1], t
                        })
                    }, function(e) {
                        return r[24] !== void 0 ? r[26] = (r[6].push(r[24]), r[6]) : 0
                    }])
                }) : t.resolve()
            }, function(e) {
                return r[8] = t.i64.of_int32(r[6].length), t.i64.gt(r[8], t.i64.cast([0, 0])) ? t.sequence([function(e) {
                    return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[6], t.i64.cast([0, 0])).then(function(e) {
                        var t;
                        return t = e, r[23] = t[0], r[24] = t[1], t
                    })
                }, function(e) {
                    return r[9] = r[23]
                }]) : t.resolve(r[9] = void 0)
            }, function(e) {
                var o, a, i, l;
                return r[2] ? r[10] = !1 : r[10] = !0, r[10] ? (r[3] ? r[23] = !1 : r[23] = !0, r[23] ? (i = [void 0, void 0, r[9], r[6], r[4]], r[24] = i[0], r[25] = i[1], r[26] = i[2], r[27] = i[3], r[28] = i[4]) : (a = [void 0, r[3], r[9], r[6], r[4]], r[24] = a[0], r[25] = a[1], r[26] = a[2], r[27] = a[3], r[28] = a[4]), l = [r[24], r[25], r[26], r[27], r[28]], r[11] = l[0], r[12] = l[1], r[13] = l[2], r[14] = l[3], r[15] = l[4]) : (r[23] = r[2].get("payload"), o = [r[23], r[3], r[9], r[6], r[4]], r[11] = o[0], r[12] = o[1], r[13] = o[2], r[14] = o[3], r[15] = o[4]), r[23] = new t.Map, r[24] = r[23].set("success", r[11]), r[25] = r[23].set("failure", r[12]), r[26] = r[23].set("protobuf_failure", r[13]), r[27] = r[23].set("protobuf_failures", r[14]), r[28] = r[23].set("context", r[15]), r[29] = t.toJSON(r[23]), r[16] = r[29], r[17] = t.i64.of_float(Date.now()), r[18] = t.i64.random(), r[20] = "Finishing execution. Execution time: ", r[21] = t.i64.to_string(t.i64.sub(r[17], r[0])), r[22] = " ms", r[19] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][taskSerializerEncryptedBackupsUpload] ", r[19], r[20], r[19], r[21], r[19], r[22]].join("")), t.i64.eq(t.i64.mod_(r[18], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[23] = ",", r[24] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "taskSerializerEncryptedBackupsUpload", [r[20], r[23], r[21], r[23], r[22]].join(""), r[24], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var n;
                return n = [r[16], t.i64.cast([0, 50026])], o[0] = n[0], o[1] = n[1], n
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsTaskSerializerEncryptedBackupsUploadStoredProcedure", e.__tables__ = ["pending_backups_context_v2"], a.exports = e
}), null)
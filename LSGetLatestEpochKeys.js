__d("LSGetLatestEpochKeys", ["LSLogMebClientEvent.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(n) {
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][getLatestEpochKeys] Beginning execution."), r[1] = t.i64.of_float(Date.now()), r[2] = "", r[3] = void 0, r[4] = void 0, r[5] = void 0, e[0] ? t.resolve(0) : (r[15] = void 0, t.i64.neq(r[15], void 0) ? t.sequence([function(e) {
                    return t.count(t.db.table(169).fetch([
                        [
                            [r[15]]
                        ]
                    ])).then(function(e) {
                        return r[16] = e
                    })
                }, function(e) {
                    return t.i64.le(r[16], t.i64.cast([0, 1])) ? t.sequence([function(e) {
                        return t.db.table(169).fetch([
                            [
                                [r[15]]
                            ]
                        ]).next().then(function(e, n) {
                            var o, a, i = e.done,
                                l = e.value;
                            return i ? (r[26] = new t.Map, r[26].set("error_msg", "Expected a nonempty query result"), r[26].set("code", t.i64.cast([0, 3])), r[26].set("src_line", "MEBEpochClientUtils.php:313 MEBEpochClientUtils::requireEpochReturnShapeFromPersistentEpochsTableDirectly()"), r[27] = t.createArray(), r[28] = (r[27].push(r[26]), r[27]), o = [void 0, r[27]], r[22] = o[0], r[23] = o[1]) : (n = l.item, r[26] = new t.Map, r[26].set("epoch_id", n.epochId), r[26].set("backup_id", n.backupId), r[26].set("epoch_anon_id_blob", n.epochAnonIdBlob), r[26].set("epoch_root_key_blob", n.epochRootKeyBlob), r[26].set("epoch_status", n.epochStatus), r[26].set("epoch_head", n.epochHead), r[26].set("authority_level", n.authorityLevel), a = [r[26], void 0], r[22] = a[0], r[23] = a[1])
                        })
                    }, function(e) {
                        return r[25] = new t.Map, r[25].set("value", r[22]), r[25].set("errors", r[23]), r[17] = r[25]
                    }]) : t.resolve((r[22] = new t.Map, r[22].set("error_msg", "Expected at most one result"), r[22].set("code", t.i64.cast([0, 4])), r[22].set("src_line", "MEBEpochClientUtils.php:313 MEBEpochClientUtils::requireEpochReturnShapeFromPersistentEpochsTableDirectly()"), r[23] = t.createArray(), r[25] = (r[23].push(r[22]), r[23]), r[24] = new t.Map, r[24].set("value", void 0), r[24].set("errors", r[23]), r[17] = r[24]))
                }, function(e) {
                    return r[18] = r[17].get("value"), r[18] !== void 0 ? (r[22] = r[18].get("epoch_id"), r[23] = r[18].get("backup_id"), r[24] = r[18].get("epoch_anon_id_blob"), r[25] = r[18].get("epoch_root_key_blob"), r[26] = r[18].get("epoch_status"), r[27] = r[18].get("epoch_head"), r[28] = r[18].get("authority_level"), r[29] = r[17], r[19] = r[29]) : (r[22] = r[17].get("errors"), r[23] = r[17].get("errors"), r[24] = new t.Map, r[24].set("value", void 0), r[24].set("errors", r[22]), r[19] = r[24]), r[20] = r[19].get("value"), r[20] !== void 0 ? (r[22] = r[20].get("epoch_id"), r[23] = r[20].get("backup_id"), r[24] = r[20].get("epoch_anon_id_blob"), r[25] = r[20].get("epoch_root_key_blob"), r[26] = r[20].get("epoch_status"), r[27] = r[20].get("epoch_head"), r[28] = r[20].get("authority_level"), r[2] = t.blobs.to_string(r[24]), r[3] = r[22], r[4] = r[25], t.blobs.neq(r[27], void 0) && (r[5] = r[27]), r[21] = !0) : (r[22] = r[19].get("errors"), r[23] = r[19].get("errors"), r[21] = !1)
                }]) : t.resolve())
            }, function(n) {
                return t.i64.neq(r[3], void 0) ? t.resolve(0) : t.sequence([function(n) {
                    return r[15] = void 0, r[16] = "", r[17] = void 0, r[18] = void 0, t.forEach(t.filter(t.db.table(169).fetch(), function(n) {
                        return e[0] || t.i64.eq(n.authorityLevel, t.i64.cast([0, 80]))
                    }), function(e) {
                        var n = e.item;
                        return r[20] = t.blobs.to_string(n.epochAnonIdBlob), t.i64.eq([0, r[20].length], [0, r[16].length]) ? r[19] = r[20] > r[16] : r[19] = t.i64.gt([0, r[20].length], [0, r[16].length]), r[19] ? (r[15] = n.epochId, r[16] = r[20], r[17] = n.epochRootKeyBlob, r[18] = n.epochHead) : 0
                    })
                }, function(e) {
                    return t.i64.neq(r[15], void 0) && (r[2] = r[16], r[3] = r[15], r[4] = r[17], t.blobs.neq(r[18], void 0) && (r[5] = r[18]), r[19] = t.i64.of_float(Date.now())), 0
                }])
            }, function(e) {
                var o, a, i, l, s, u;
                return r[11] = t.blobs.of_string(r[2]), t.i64.neq(r[3], void 0) ? (t.blobs.neq(r[11], void 0) ? (t.blobs.neq(r[4], void 0) ? (r[19] = new t.Map, r[19].set("epoch_id", r[3]), r[19].set("epoch_root_key", r[4]), r[19].set("epoch_anon_id", r[11]), r[19].set("epoch_head", r[5]), r[20] = new t.Map, r[20].set("epoch_keys", r[19]), o = [r[20], void 0], r[17] = o[0], r[18] = o[1]) : (r[19] = new t.Map, r[19].set("error_code", t.i64.cast([0, 402])), r[19].set("error_message", "failed to query latest epoch"), r[19].set("stored_procedure", "LSEncryptedBackupsGetLatestEpochKeysStoredProcedure"), a = [void 0, r[19]], r[17] = a[0], r[18] = a[1]), i = [r[17], r[18]], r[15] = i[0], r[16] = i[1]) : (r[17] = new t.Map, r[17].set("error_code", t.i64.cast([0, 403])), r[17].set("error_message", "failed to query latest epoch"), r[17].set("stored_procedure", "LSEncryptedBackupsGetLatestEpochKeysStoredProcedure"), l = [void 0, r[17]], r[15] = l[0], r[16] = l[1]), s = [r[15], r[16]], r[6] = s[0], r[7] = s[1]) : (r[15] = new t.Map, r[15].set("error_code", t.i64.cast([0, 400])), r[15].set("error_message", "failed to query latest epoch"), r[15].set("stored_procedure", "LSEncryptedBackupsGetLatestEpochKeysStoredProcedure"), u = [void 0, r[15]], r[6] = u[0], r[7] = u[1]), r[8] = t.i64.of_float(Date.now()), r[9] = t.i64.random(), r[12] = "Finishing execution. Execution time: ", r[13] = t.i64.to_string(t.i64.sub(r[8], r[0])), r[14] = " ms", r[10] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][getLatestEpochKeys] ", r[10], r[12], r[10], r[13], r[10], r[14]].join("")), t.i64.eq(t.i64.mod_(r[9], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[15] = ",", r[16] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "getLatestEpochKeys", [r[12], r[15], r[13], r[15], r[14]].join(""), r[16], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var t;
                return t = [r[6], r[7]], o[0] = t[0], o[1] = t[1], t
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsGetLatestEpochKeysStoredProcedure", e.__tables__ = ["secure_encrypted_backups_epochs"], a.exports = e
}), null)
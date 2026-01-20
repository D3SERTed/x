__d("LSEncryptIdentifiersV2", ["LSBase64Encode.nop", "LSBinaryToHex.nop", "LSGetBlobFromInt64BE.nop", "LSGetBlobFromString.nop", "LSHmac_v2.nop", "LSLogMebClientEvent.nop", "LSOcmfClientMap.nop", "LSOpeEncrypt.nop", "LSTruncateSortKey.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(o) {
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][encryptIdentifiersV2] Beginning execution."), r[1] = t.i64.of_float(Date.now()), r[2] = e[6].get("ocmf_shared_key"), t.nativeOperation(n("LSGetBlobFromString.nop"), e[2]).then(function(e) {
                    var t;
                    return t = e, r[3] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSHmac_v2.nop"), t.blob("bWFpbGJveF9pZF9zY29wZQ=="), r[3]).then(function(e) {
                    var t;
                    return t = e, r[4] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSOcmfClientMap.nop"), r[2], r[4]).then(function(e) {
                    var t;
                    return t = e, r[5] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSBase64Encode.nop"), r[5]).then(function(e) {
                    var t;
                    return t = e, r[6] = t[0], t
                })
            }, function(o) {
                return t.i64.eq(e[0], t.i64.cast([0, 2])) && t.i64.eq(e[1], t.i64.cast([0, 2])) ? r[7] = e[5] : r[7] = e[3], r[8] = e[6].get("ocmf_shared_key"), t.nativeOperation(n("LSGetBlobFromString.nop"), r[7]).then(function(e) {
                    var t;
                    return t = e, r[9] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSHmac_v2.nop"), t.blob("dGhyZWFkX2lkX3Njb3Bl"), r[9]).then(function(e) {
                    var t;
                    return t = e, r[10] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSOcmfClientMap.nop"), r[8], r[10]).then(function(e) {
                    var t;
                    return t = e, r[11] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSBase64Encode.nop"), r[11]).then(function(e) {
                    var t;
                    return t = e, r[12] = t[0], t
                })
            }, function(o) {
                return r[13] = e[6].get("ope_key"), t.nativeOperation(n("LSGetBlobFromInt64BE.nop"), e[4]).then(function(e) {
                    var t;
                    return t = e, r[14] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSTruncateSortKey.nop"), r[14]).then(function(e) {
                    var t;
                    return t = e, r[15] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSOpeEncrypt.nop"), r[13], r[15], t.i64.cast([0, 16])).then(function(e) {
                    var t;
                    return t = e, r[16] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSBinaryToHex.nop"), r[16]).then(function(e) {
                    var t;
                    return t = e, r[17] = t[0], t
                })
            }, function(o) {
                return r[18] = e[6].get("ocmf_shared_key"), t.nativeOperation(n("LSGetBlobFromString.nop"), e[5]).then(function(e) {
                    var t;
                    return t = e, r[19] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSHmac_v2.nop"), t.blob("bWVzc2FnZV9pZF9zY29wZQ=="), r[19]).then(function(e) {
                    var t;
                    return t = e, r[20] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSOcmfClientMap.nop"), r[18], r[20]).then(function(e) {
                    var t;
                    return t = e, r[21] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSBase64Encode.nop"), r[21]).then(function(e) {
                    var t;
                    return t = e, r[22] = t[0], t
                })
            }, function(e) {
                return r[23] = new t.Map, r[23].set("backup_id_ocmf_partial", r[6] == null ? "" : r[6]), r[23].set("act_thread_id_ocmf_partial", r[12] == null ? "" : r[12]), r[23].set("timestamp_encrypted", r[17] == null ? "" : r[17]), r[23].set("otid_ocmf_partial", r[22] == null ? "" : r[22]), r[24] = t.i64.of_float(Date.now()), r[25] = t.i64.random(), r[27] = "Finishing execution. Execution time: ", r[28] = t.i64.to_string(t.i64.sub(r[24], r[0])), r[29] = " ms", r[26] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][encryptIdentifiersV2] ", r[26], r[27], r[26], r[28], r[26], r[29]].join("")), t.i64.eq(t.i64.mod_(r[25], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[30] = ",", r[31] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "encryptIdentifiersV2", [r[27], r[30], r[28], r[30], r[29]].join(""), r[31], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var t;
                return t = [r[23], void 0], o[0] = t[0], o[1] = t[1], t
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsEncryptIdentifiersV2StoredProcedure", e.__tables__ = [], a.exports = e
}), null)
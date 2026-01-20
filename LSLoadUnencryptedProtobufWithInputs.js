__d("LSLoadUnencryptedProtobufWithInputs", ["LSBase64Encode.nop", "LSGetBlobFromString.nop", "LSLogMebClientEvent.nop", "LSQueryLocalPersistenceStoreForBackup.nop", "LSQueryLocalPersistenceStoreSupplementalForBackup.nop", "LSQueryLocalPersistenceStoreTagsForBackup.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(o) {
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][loadUnencryptedProtobufWithInputs] Beginning execution."), r[1] = t.i64.of_float(Date.now()), t.i64.eq(e[0], t.i64.cast([0, 1])) ? t.sequence([function(o) {
                    return t.nativeOperation(n("LSQueryLocalPersistenceStoreForBackup.nop"), e[1], e[2]).then(function(e) {
                        var t;
                        return t = e, r[10] = t[0], r[11] = t[1], r[12] = t[2], t
                    })
                }, function(o) {
                    return t.nativeOperation(n("LSQueryLocalPersistenceStoreTagsForBackup.nop"), e[1], e[2]).then(function(e) {
                        var t;
                        return t = e, r[13] = t[0], t
                    })
                }, function(o) {
                    var a, i, l;
                    return t.blobs.neq(r[10], void 0) ? t.sequence([function(e) {
                        return t.nativeOperation(n("LSBase64Encode.nop"), r[10]).then(function(e) {
                            var t;
                            return t = e, r[16] = t[0], t
                        })
                    }, function(n) {
                        var o, a, i;
                        return r[16] !== void 0 ? (r[13] !== void 0 ? (r[21] = new t.Map, r[21].set("message_tags", r[13]), r[22] = t.toJSON(r[21]), r[19] = r[22]) : r[19] = void 0, r[20] = new t.Map, r[20].set("backup_action", e[0]), r[20].set("protobuf_encrypted", r[16]), r[20].set("supplemental_data_encrypted", void 0), r[20].set("timestamp_ms", e[4]), r[20].set("message_tags", r[19]), o = [r[20], void 0], r[17] = o[0], r[18] = o[1]) : ((function(e) {
                            t.logger(e).info(e)
                        })("[EncryptedBackups][LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure] Returning error PROTOBUF_FORMATTING_FAILED"), r[19] = new t.Map, r[19].set("error_code", t.i64.cast([0, 68])), r[19].set("stored_procedure", "LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure"), r[19].set("error_message", ""), a = [void 0, r[19]], r[17] = a[0], r[18] = a[1]), i = [r[17], r[18]], r[14] = i[0], r[15] = i[1]
                    }]) : t.resolve((r[12] ? ((function(e) {
                        t.logger(e).info(e)
                    })("[EncryptedBackups][LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure] Returning error PROTOBUF_ALREADY_DELETED"), r[18] = new t.Map, r[18].set("error_code", t.i64.cast([0, 70])), r[18].set("stored_procedure", "LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure"), r[18].set("error_message", ""), a = [void 0, r[18]], r[16] = a[0], r[17] = a[1]) : ((function(e) {
                        t.logger(e).info(e)
                    })("[EncryptedBackups][LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure] Returning error PROTOBUF_NOT_FOUND_IN_TOPLEVEL_TABLE"), r[18] = new t.Map, r[18].set("error_code", t.i64.cast([0, 63])), r[18].set("stored_procedure", "LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure"), r[18].set("error_message", ""), i = [void 0, r[18]], r[16] = i[0], r[17] = i[1]), l = [r[16], r[17]], r[14] = l[0], r[15] = l[1]))
                }, function(e) {
                    var t;
                    return t = [r[14], r[15]], r[2] = t[0], r[3] = t[1], t
                }]) : t.sequence([function(o) {
                    var a, i, l;
                    return t.i64.eq(e[0], t.i64.cast([0, 2])) ? t.sequence([function(o) {
                        var a;
                        return e[3] !== void 0 ? t.sequence([function(o) {
                            return t.nativeOperation(n("LSQueryLocalPersistenceStoreSupplementalForBackup.nop"), e[1], e[2], e[3]).then(function(e) {
                                var t;
                                return t = e, r[14] = t[0], r[15] = t[1], t
                            })
                        }, function(o) {
                            return t.nativeOperation(n("LSQueryLocalPersistenceStoreTagsForBackup.nop"), e[1], e[2]).then(function(e) {
                                var t;
                                return t = e, r[16] = t[0], t
                            })
                        }, function(o) {
                            var a;
                            return t.blobs.neq(r[14], void 0) ? t.sequence([function(o) {
                                return t.nativeOperation(n("LSGetBlobFromString.nop"), e[3]).then(function(e) {
                                    var t;
                                    return t = e, r[19] = t[0], t
                                })
                            }, function(o) {
                                var a;
                                return t.blobs.neq(r[19], void 0) ? t.sequence([function(e) {
                                    return r[22] = new t.Map, r[22].set("sk_ciphertext", r[19]), r[22].set("sk_hash", r[19]), t.nativeOperation(n("LSBase64Encode.nop"), r[14]).then(function(e) {
                                        var t;
                                        return t = e, r[23] = t[0], t
                                    })
                                }, function(n) {
                                    var o, a, i;
                                    return r[23] !== void 0 ? (r[16] !== void 0 ? (r[28] = new t.Map, r[28].set("message_tags", r[16]), r[29] = t.toJSON(r[28]), r[26] = r[29]) : r[26] = void 0, r[27] = new t.Map, r[27].set("backup_action", e[0]), r[27].set("protobuf_encrypted", r[23]), r[27].set("supplemental_data_encrypted", r[22]), r[27].set("timestamp_ms", e[4]), r[27].set("message_tags", r[26]), o = [r[27], void 0], r[24] = o[0], r[25] = o[1]) : ((function(e) {
                                        t.logger(e).info(e)
                                    })("[EncryptedBackups][LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure] Returning error PROTOBUF_FORMATTING_FAILED"), r[26] = new t.Map, r[26].set("error_code", t.i64.cast([0, 68])), r[26].set("stored_procedure", "LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure"), r[26].set("error_message", ""), a = [void 0, r[26]], r[24] = a[0], r[25] = a[1]), i = [r[24], r[25]], r[20] = i[0], r[21] = i[1]
                                }]) : t.resolve(((function(e) {
                                    t.logger(e).info(e)
                                })("[EncryptedBackups][LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure] Returning error SUPPLEMENTAL_FORMATTING_FAILED"), r[22] = new t.Map, r[22].set("error_code", t.i64.cast([0, 69])), r[22].set("stored_procedure", "LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure"), r[22].set("error_message", ""), a = [void 0, r[22]], r[20] = a[0], r[21] = a[1]))
                            }, function(e) {
                                var t;
                                return t = [r[20], r[21]], r[17] = t[0], r[18] = t[1], t
                            }]) : t.resolve(((function(e) {
                                t.logger(e).info(e)
                            })("[EncryptedBackups][LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure] Returning error PROTOBUF_NOT_FOUND_IN_SUPPLEMENTAL_TABLE"), r[19] = new t.Map, r[19].set("error_code", t.i64.cast([0, 64])), r[19].set("stored_procedure", "LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure"), r[19].set("error_message", ""), a = [void 0, r[19]], r[17] = a[0], r[18] = a[1]))
                        }, function(e) {
                            var t;
                            return t = [r[17], r[18]], r[12] = t[0], r[13] = t[1], t
                        }]) : t.resolve(((function(e) {
                            t.logger(e).info(e)
                        })("[EncryptedBackups][LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure] Returning error SUPPLEMENTAL_KEY_NOT_SET_IN_CONTEXT_TABLE"), r[14] = new t.Map, r[14].set("error_code", t.i64.cast([0, 65])), r[14].set("stored_procedure", "LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure"), r[14].set("error_message", ""), a = [void 0, r[14]], r[12] = a[0], r[13] = a[1]))
                    }, function(e) {
                        var t;
                        return t = [r[12], r[13]], r[10] = t[0], r[11] = t[1], t
                    }]) : t.resolve((t.i64.eq(e[0], t.i64.cast([0, 3])) ? (r[14] = new t.Map, r[14].set("backup_action", e[0]), r[14].set("protobuf_encrypted", void 0), r[14].set("supplemental_data_encrypted", void 0), r[14].set("timestamp_ms", e[4]), r[14].set("message_tags", void 0), a = [r[14], void 0], r[12] = a[0], r[13] = a[1]) : ((function(e) {
                        t.logger(e).info(e)
                    })("[EncryptedBackups][LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure] Returning error INVALID_BACKUP_OPERATION"), r[14] = new t.Map, r[14].set("error_code", t.i64.cast([-1, 4294967289])), r[14].set("stored_procedure", "LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure"), r[14].set("error_message", ""), i = [void 0, r[14]], r[12] = i[0], r[13] = i[1]), l = [r[12], r[13]], r[10] = l[0], r[11] = l[1]))
                }, function(e) {
                    var t;
                    return t = [r[10], r[11]], r[2] = t[0], r[3] = t[1], t
                }])
            }, function(e) {
                return r[4] = t.i64.of_float(Date.now()), r[5] = t.i64.random(), r[7] = "Finishing execution. Execution time: ", r[8] = t.i64.to_string(t.i64.sub(r[4], r[0])), r[9] = " ms", r[6] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][loadUnencryptedProtobufWithInputs] ", r[6], r[7], r[6], r[8], r[6], r[9]].join("")), t.i64.eq(t.i64.mod_(r[5], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[10] = ",", r[11] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "loadUnencryptedProtobufWithInputs", [r[7], r[10], r[8], r[10], r[9]].join(""), r[11], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var t;
                return t = [r[2], r[3]], o[0] = t[0], o[1] = t[1], t
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsLoadUnencryptedProtobufWithInputsStoredProcedure", e.__tables__ = [], a.exports = e
}), null)
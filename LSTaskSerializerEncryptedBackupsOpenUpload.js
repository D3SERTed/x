__d("LSTaskSerializerEncryptedBackupsOpenUpload", ["LSArrayGetObjectAt", "LSBase64Encode.nop", "LSDeserializeFromJsonIntoDictionaryV2.nop", "LSLoadUnencryptedProtobufBackupSerializedPayloadData", "LSLogMebClientEvent.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(o) {
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][taskSerializerEncryptedBackupsOpenUpload] Beginning execution."), r[1] = t.i64.of_float(Date.now()), t.storedProcedure(n("LSLoadUnencryptedProtobufBackupSerializedPayloadData"), e[0]).then(function(e) {
                    var t;
                    return t = e, r[2] = t[0], r[3] = t[1], r[4] = t[2], t
                })
            }, function(e) {
                var o, a, i;
                return r[2] !== void 0 ? t.sequence([function(e) {
                    return r[15] = r[2].get("message_identifiers"), r[16] = r[2].get("unencrypted_protobuf_backup_payload"), r[17] = r[15].get("server_thread_id"), r[18] = r[15].get("timestamp"), r[19] = r[15].get("otid"), r[20] = r[15].get("act_thread_id"), r[21] = new t.Map, r[21].set("server_thread_key", r[17]), r[21].set("timestamp", r[18]), r[21].set("otid", r[19]), r[21].set("wa_thread_id", t.i64.from_string(r[20])), r[22] = new t.Map, r[22].set("message_identifiers", r[21]), r[23] = r[2].get("extra_data_for_eb_upload"), r[23] !== void 0 ? t.sequence([function(e) {
                        return t.nativeOperation(n("LSDeserializeFromJsonIntoDictionaryV2.nop"), r[23]).then(function(e) {
                            var t;
                            return t = e, r[32] = t[0], t
                        })
                    }, function(e) {
                        return r[33] = new t.Map, r[34] = r[32].keys(), r[35] = t.i64.of_int32(r[34].length), t.i64.gt(r[35], t.i64.cast([0, 0])) ? t.loopAsync(r[35], function(e) {
                            return r[36] = e, t.sequence([function(e) {
                                return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[34], r[36]).then(function(e) {
                                    var t;
                                    return t = e, r[37] = t[0], r[38] = t[1], t
                                })
                            }, function(e) {
                                return r[39] = r[32].get(r[37]), r[33].set(r[37], r[39])
                            }])
                        }) : t.resolve()
                    }, function(e) {
                        return r[24] = r[33]
                    }]) : t.resolve(r[24] = void 0)
                }, function(e) {
                    return r[24] !== void 0 ? t.sequence([function(e) {
                        return r[32] = r[24].get("mt"), r[32] ? r[33] = !1 : r[33] = !0, r[33] ? t.resolve(r[34] = void 0) : t.sequence([function(e) {
                            return r[36] = new t.Map, r[37] = r[32].keys(), r[38] = t.i64.of_int32(r[37].length), t.i64.gt(r[38], t.i64.cast([0, 0])) ? t.loopAsync(r[38], function(e) {
                                return r[39] = e, t.sequence([function(e) {
                                    return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[37], r[39]).then(function(e) {
                                        var t;
                                        return t = e, r[40] = t[0], r[41] = t[1], t
                                    })
                                }, function(e) {
                                    return r[42] = r[32].get(r[40]), r[36].set(r[40], r[42])
                                }])
                            }) : t.resolve()
                        }, function(e) {
                            return r[34] = r[36]
                        }])
                    }, function(e) {
                        return r[34] !== void 0 ? (r[36] = t.toJSON(r[34]), r[35] = r[36]) : r[35] = void 0, r[25] = r[35]
                    }]) : t.resolve(r[25] = void 0)
                }, function(e) {
                    return r[26] = r[16].get("supplemental_data_encrypted"), r[26] !== void 0 ? t.sequence([function(e) {
                        return r[32] = r[16].get("protobuf_encrypted"), r[33] = r[16].get("backup_action"), r[34] = r[16].get("timestamp_ms"), r[35] = r[26].get("sk_ciphertext"), t.nativeOperation(n("LSBase64Encode.nop"), r[35]).then(function(e) {
                            var t;
                            return t = e, r[36] = t[0], t
                        })
                    }, function(e) {
                        return r[37] = r[26].get("sk_hash"), t.nativeOperation(n("LSBase64Encode.nop"), r[37]).then(function(e) {
                            var t;
                            return t = e, r[38] = t[0], t
                        })
                    }, function(e) {
                        return r[39] = new t.Map, r[39].set("supplementary_data_key", void 0), r[39].set("encrypted_protobuf", r[32]), r[39].set("key_value_backup_action", r[33]), r[39].set("protobuf_ts_ms", r[34]), r[39].set("supplemental_key_ciphertext", r[36]), r[39].set("supplemental_key_hash", r[38]), r[39].set("message_tags", r[25]), r[27] = r[39]
                    }]) : t.resolve((r[32] = r[16].get("protobuf_encrypted"), r[33] = r[16].get("backup_action"), r[34] = r[16].get("timestamp_ms"), r[35] = new t.Map, r[35].set("supplementary_data_key", void 0), r[35].set("encrypted_protobuf", r[32]), r[35].set("key_value_backup_action", r[33]), r[35].set("protobuf_ts_ms", r[34]), r[35].set("message_tags", r[25]), r[27] = r[35]))
                }, function(e) {
                    return r[22].set("key_value_backup_unencrypted_payload", r[27]), r[28] = r[2].get("sender_id"), r[22].set("sender_id", r[28]), r[29] = r[2].get("attachment_backup_payload"), r[29] !== void 0 && r[22].set("attachment_backup_payload", r[29]), r[24] !== void 0 ? t.sequence([function(e) {
                        return r[32] = r[24].get("ttd"), r[32] ? r[33] = !1 : r[33] = !0, r[33] ? t.resolve(r[34] = void 0) : t.sequence([function(e) {
                            return r[36] = new t.Map, r[37] = r[32].keys(), r[38] = t.i64.of_int32(r[37].length), t.i64.gt(r[38], t.i64.cast([0, 0])) ? t.loopAsync(r[38], function(e) {
                                return r[39] = e, t.sequence([function(e) {
                                    return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[37], r[39]).then(function(e) {
                                        var t;
                                        return t = e, r[40] = t[0], r[41] = t[1], t
                                    })
                                }, function(e) {
                                    return r[42] = r[32].get(r[40]), r[36].set(r[40], r[42])
                                }])
                            }) : t.resolve()
                        }, function(e) {
                            return r[34] = r[36]
                        }])
                    }, function(e) {
                        return r[34] !== void 0 ? (r[36] = t.toJSON(r[34]), r[35] = r[36]) : r[35] = void 0, r[30] = r[35]
                    }]) : t.resolve(r[30] = void 0)
                }, function(e) {
                    var n;
                    return r[30] !== void 0 && r[22].set("tags_to_delete", r[30]), r[31] = t.toJSON(r[22]), n = [r[31], void 0, r[4]], r[5] = n[0], r[6] = n[1], r[7] = n[2]
                }]) : t.resolve((r[3] ? r[15] = !1 : r[15] = !0, r[15] ? (a = [void 0, void 0, r[4]], r[16] = a[0], r[17] = a[1], r[18] = a[2]) : (o = [void 0, r[3], r[4]], r[16] = o[0], r[17] = o[1], r[18] = o[2]), i = [r[16], r[17], r[18]], r[5] = i[0], r[6] = i[1], r[7] = i[2]))
            }, function(e) {
                return r[15] = new t.Map, r[16] = r[15].set("success", r[5]), r[17] = r[15].set("failure", r[6]), r[18] = r[15].set("context", r[7]), r[19] = t.toJSON(r[15]), r[8] = r[19], r[9] = t.i64.of_float(Date.now()), r[10] = t.i64.random(), r[12] = "Finishing execution. Execution time: ", r[13] = t.i64.to_string(t.i64.sub(r[9], r[0])), r[14] = " ms", r[11] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][taskSerializerEncryptedBackupsOpenUpload] ", r[11], r[12], r[11], r[13], r[11], r[14]].join("")), t.i64.eq(t.i64.mod_(r[10], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[15] = ",", r[16] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "taskSerializerEncryptedBackupsOpenUpload", [r[12], r[15], r[13], r[15], r[14]].join(""), r[16], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var n;
                return n = [r[8], t.i64.cast([0, 50048])], o[0] = n[0], o[1] = n[1], n
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsTaskSerializerEncryptedBackupsOpenUploadStoredProcedure", e.__tables__ = [], a.exports = e
}), null)
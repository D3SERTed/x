__d("LSSerializeBackupPayloadV2", ["LSArrayGetObjectAt", "LSBase64Encode.nop", "LSCreateDerivedKeys.nop", "LSDeriveValueSecretRefV2", "LSEncryptIdentifiersV2", "LSEncryptMessagePayloadV2", "LSGetBlobFromString.nop", "LSGetLatestEpochKeys", "LSIsEncryptionVersionSecure", "LSLoadAndEncryptProtobufV2", "LSLogMebClientEvent.nop", "LSLogWebQpl.nop", "LSQplAnnotateBool.nop", "LSQplAnnotateString.nop", "LSQplMarkEnd.nop", "LSQplMarkPoint.nop", "LSQplStartTrace.nop", "gkx"], (function(t, n, r, o, a, i, l) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            o = [],
            a = [];
        return t.sequence([function(i) {
            return t.sequence([function(n) {
                return o[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][serializeBackupPayloadV2] Beginning execution."), o[1] = t.i64.of_float(Date.now()), o[19] = t.i64.mul(o[1], t.i64.cast([0, 1e6])), o[2] = t.i64.random(), o[6] = t.i64.to_string(o[2]), t.db.table(2).fetch([
                    [
                        [e[0]]
                    ]
                ]).next().then(function(e, t) {
                    var n = e.done,
                        r = e.value;
                    return n ? o[3] = void 0 : (t = r.item, o[3] = t.dataTraceId)
                })
            }, function(e) {
                return o[3] !== void 0 ? o[5] = o[3] : o[5] = void 0, o[6] !== void 0 ? t.nativeOperation(n("LSQplStartTrace.nop"), t.i64.cast([0, 637746317]), o[6], !0, o[5]) : t.resolve()
            }, function(e) {
                return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkPoint.nop"), t.i64.cast([0, 637746317]), o[6], "LSEncryptedBackupsSerializeBackupPayloadV2StoredProcedure_start") : t.resolve()
            }, function(e) {
                return t.islc(t.filter(t.db.table(168).fetch(), function(e) {
                    return t.i64.eq(e.authorityLevel, t.i64.cast([0, 80])) || !1
                }), 0, t.i64.to_float(t.i64.cast([0, 1]))).next().then(function(e, n) {
                    var r, a, i = e.done,
                        l = e.value;
                    return i ? (o[23] = new t.Map, o[23].set("error_msg", "Expected a nonempty query result"), o[23].set("code", t.i64.cast([0, 3])), o[23].set("src_line", "MEBClientStateUtils.php:256 MEBClientStateUtils::maybeClientStateFromDatabaseDirectly()"), o[24] = t.createArray(), o[25] = (o[24].push(o[23]), o[24]), r = [void 0, o[24]], o[7] = r[0], o[8] = r[1]) : (n = l.item, o[23] = new t.Map, o[23].set("backup_id", n.backupId), o[23].set("device_public_key_blob", n.devicePublicKeyBlob), o[23].set("device_private_key_blob", n.devicePrivateKeyBlob), o[23].set("epoch_storage_public_key_blob", n.epochStoragePublicKeyBlob), o[23].set("epoch_storage_private_key_blob", n.epochStoragePrivateKeyBlob), o[23].set("epoch_auth_public_key_blob", n.epochAuthPublicKeyBlob), o[23].set("epoch_auth_private_key_blob", n.epochAuthPrivateKeyBlob), o[23].set("mailbox_root_key_blob", n.mailboxRootKeyBlob), o[23].set("ocmf_client_state_blob", n.ocmfClientStateBlob), o[23].set("orf_client_state_v2_blob", void 0), o[23].set("orf_v2_authority_level", void 0), o[23].set("oblivious_validation_token_blob", n.obliviousValidationTokenBlob), o[23].set("device_id", n.deviceId), o[23].set("backup_tenancy", n.backupTenancy), o[23].set("encryption_version", n.encryptionVersion), o[23].set("revision_version", n.revisionVersion), o[23].set("initialize_restore_result", void 0), o[23].set("device_creation_timestamp_sec", void 0), o[23].set("authority_level", n.authorityLevel), a = [o[23], void 0], o[7] = a[0], o[8] = a[1])
                })
            }, function(a) {
                return o[10] = new t.Map, o[10].set("value", o[7]), o[10].set("errors", o[8]), o[11] = o[10].get("value"), o[11] !== void 0 ? t.sequence([function(a) {
                    return o[23] = o[11].get("backup_id"), o[24] = o[11].get("device_public_key_blob"), o[25] = o[11].get("device_private_key_blob"), o[26] = o[11].get("epoch_storage_public_key_blob"), o[27] = o[11].get("epoch_storage_private_key_blob"), o[28] = o[11].get("epoch_auth_public_key_blob"), o[29] = o[11].get("epoch_auth_private_key_blob"), o[30] = o[11].get("mailbox_root_key_blob"), o[31] = o[11].get("ocmf_client_state_blob"), o[32] = o[11].get("orf_client_state_v2_blob"), o[33] = o[11].get("orf_v2_authority_level"), o[34] = o[11].get("oblivious_validation_token_blob"), o[35] = o[11].get("device_id"), o[36] = o[11].get("backup_tenancy"), o[37] = o[11].get("encryption_version"), o[38] = o[11].get("revision_version"), o[39] = o[11].get("initialize_restore_result"), o[40] = o[11].get("device_creation_timestamp_sec"), o[41] = o[11].get("authority_level"), t.i64.neq(o[35], void 0) ? t.sequence([function(e) {
                        return o[46] = void 0, t.i64.neq(o[46], void 0) ? t.resolve(o[47] = o[46]) : t.sequence([function(e) {
                            return o[55] = t.createArray(), t.storedProcedure(n("LSIsEncryptionVersionSecure"), t.i64.cast([0, 0])).then(function(e) {
                                var t;
                                return t = e, o[56] = t[0], t
                            })
                        }, function(e) {
                            return o[56] && (o[65] = (o[55].push(t.i64.cast([0, 0])), o[55])), t.storedProcedure(n("LSIsEncryptionVersionSecure"), t.i64.cast([0, 2])).then(function(e) {
                                var t;
                                return t = e, o[57] = t[0], t
                            })
                        }, function(e) {
                            return o[57] && (o[65] = (o[55].push(t.i64.cast([0, 2])), o[55])), t.storedProcedure(n("LSIsEncryptionVersionSecure"), t.i64.cast([0, 3])).then(function(e) {
                                var t;
                                return t = e, o[58] = t[0], t
                            })
                        }, function(e) {
                            return o[58] && (o[65] = (o[55].push(t.i64.cast([0, 3])), o[55])), t.storedProcedure(n("LSIsEncryptionVersionSecure"), t.i64.cast([0, 4])).then(function(e) {
                                var t;
                                return t = e, o[59] = t[0], t
                            })
                        }, function(e) {
                            return o[59] && (o[65] = (o[55].push(t.i64.cast([0, 4])), o[55])), o[60] = t.createArray(), o[61] = t.i64.of_int32(o[55].length), t.i64.gt(o[61], t.i64.cast([0, 0])) ? t.loopAsync(o[61], function(e) {
                                return o[65] = e, t.sequence([function(e) {
                                    return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), o[55], o[65]).then(function(e) {
                                        var t;
                                        return t = e, o[66] = t[0], o[67] = t[1], t
                                    })
                                }, function(e) {
                                    return o[68] = (o[60].push(o[66]), o[60])
                                }])
                            }) : t.resolve()
                        }, function(e) {
                            return t.sequence([function(e) {
                                return o[65] = t.createArray(), o[66] = t.i64.of_int32(o[60].length), t.i64.gt(o[66], t.i64.cast([0, 0])) ? t.loopAsync(o[66], function(e) {
                                    return o[68] = e, t.sequence([function(e) {
                                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), o[60], o[68]).then(function(e) {
                                            var t;
                                            return t = e, o[69] = t[0], o[70] = t[1], t
                                        })
                                    }, function(e) {
                                        return o[71] = (o[65].push(t.i64.to_string(o[69])), o[65])
                                    }])
                                }) : t.resolve()
                            }, function(e) {
                                return o[67] = o[65].join(","), o[62] = o[67]
                            }])
                        }, function(e) {
                            return o[60].some(function(e) {
                                return t.i64.eq(o[37], e)
                            }) ? o[63] = o[37] : o[63] = void 0, t.i64.neq(o[63], void 0) ? o[64] = o[63] : o[64] = void 0, o[47] = o[64]
                        }])
                    }, function(a) {
                        return t.i64.neq(o[47], void 0) ? o[48] = o[47] : o[48] = t.i64.cast([0, 0]), t.i64.neq(o[36], void 0) ? o[49] = o[36] : o[49] = t.i64.cast([0, 1]), t.db.table(177).fetch([
                            [
                                [e[0]]
                            ], "fk_pending_tasks"
                        ]).next().then(function(a, i) {
                            var l = a.done,
                                s = a.value;
                            return l ? t.sequence([function(n) {
                                return t.db.table(2).fetch([
                                    [
                                        [e[0]]
                                    ]
                                ]).next().then(function(n, r) {
                                    var a, i, l = n.done,
                                        s = n.value;
                                    return l ? (o[67] = t.i64.of_float(Date.now()), a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[67], t.i64.cast([0, 1e6])), o[19]), void 0], o[55] = a[0], o[56] = a[1], o[57] = a[2], o[58] = a[3], o[59] = a[4], o[60] = a[5], o[61] = a[6]) : (r = s.item, o[67] = t.i64.of_float(Date.now()), i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[67], t.i64.cast([0, 1e6])), o[19]), void 0], o[55] = i[0], o[56] = i[1], o[57] = i[2], o[58] = i[3], o[59] = i[4], o[60] = i[5], o[61] = i[6])
                                })
                            }, function(e) {
                                return o[63] = new t.Map, o[63].set("task_id", o[55]), o[63].set("queue_name", o[56]), o[63].set("enqueue_timestamp_ms", o[57]), o[63].set("priority", o[58]), o[63].set("first_executed_timestamp_ms", o[59]), o[63].set("execution_time_ns", o[60]), o[63].set("echo_encoding_execution_time_ns", o[61]), o[64] = new t.Map, o[64].set("task_metadata", o[63]), o[64].set("action_type", void 0), o[64].set("content_type", void 0), o[64].set("identifiers", void 0), o[64].set("identifiers_v2", void 0), o[64].set("task_creation_source", void 0), o[64].set("message_payload_source", t.i64.cast([0, 2])), o[65] = new t.Map, o[65].set("error_code", t.i64.cast([0, 5])), o[65].set("stored_procedure", "LSEncryptedBackupsSerializeBackupPayloadV2StoredProcedure"), o[65].set("error_message", "Pending backup context row not found"), o[65] !== void 0 ? (o[67] = o[65].get("stored_procedure"), o[68] = o[65].get("error_code"), o[69] = o[65].get("error_message"), o[70] = ".", o[71] = [o[67], o[70], t.i64.to_string(o[68]), o[70], o[69]].join(""), o[6] !== void 0 && o[71] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[71]) : t.resolve()) : t.resolve()
                            }, function(e) {
                                return t.resolve()
                            }, function(e) {
                                return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !1) : t.resolve()
                            }, function(e) {
                                var n;
                                return o[66] = t.createArray(), n = [void 0, o[65], o[64], o[66]], o[50] = n[0], o[51] = n[1], o[52] = n[2], o[53] = n[3]
                            }]) : (i = s.item, t.sequence([function(n) {
                                return o[62] = i.actionType, o[63] = i.contentType, o[68] = i.echoContent, o[69] = i.lsTraceId, o[67] = i.echoEncodingLatencyNs, o[66] = i.attachmentPayload, o[72] = i.attachmentErrorCode, o[70] = i.tamThreadSubtype, o[71] = i.isInstamadillo, o[55] = new t.Map, o[55].set("backup_id", t.i64.to_string(o[23])), o[55].set("act_thread_id", i.listKey), o[55].set("timestamp", i.sortKey), o[55].set("otid", i.uniqueKey), t.filter(t.db.table(305).fetch(), function(n) {
                                    return t.i64.eq(n.pendingBackupTaskId, e[0])
                                }).next().then(function(e, t) {
                                    var n = e.done,
                                        r = e.value;
                                    return n ? o[56] = !1 : (t = r.item, o[55].set("supplemental_otid", t.supplementalOfflineThreadingId), o[55].set("deletion_otid", t.deletionOfflineThreadingId), o[56] = !0)
                                })
                            }, function(e) {
                                return o[65] = t.i64.eq(void 0, void 0), o[6] !== void 0 ? t.nativeOperation(n("LSQplAnnotateBool.nop"), t.i64.cast([0, 637746317]), o[6], "should_run_device_timestamp_sync", o[65]) : t.resolve()
                            }, function(a) {
                                return o[64] = i.error == null ? t.i64.cast([0, 0]) : i.error, [t.i64.cast([0, 0]), t.i64.cast([0, 32])].some(function(e) {
                                    return t.i64.eq(o[64], e)
                                }) ? t.sequence([function(e) {
                                    return o[73] = o[55].get("act_thread_id"), o[74] = o[55].get("otid"), t.storedProcedure(n("LSGetLatestEpochKeys"), !1).then(function(e) {
                                        var t;
                                        return t = e, o[75] = t[0], o[76] = t[1], t
                                    })
                                }, function(e) {
                                    var r;
                                    return o[75] !== void 0 ? t.sequence([function(e) {
                                        return t.i64.eq(o[63], t.i64.cast([0, 1])) ? t.sequence([function(e) {
                                            return o[86] = t.createArray(), o[91] = (o[86].push(t.i64.cast([0, 32])), o[86]), t.nativeOperation(n("LSGetBlobFromString.nop"), ["thread_ope_key", "_", o[73]].join("")).then(function(e) {
                                                var t;
                                                return t = e, o[87] = t[0], t
                                            })
                                        }, function(e) {
                                            return t.nativeOperation(n("LSCreateDerivedKeys.nop"), o[87], void 0, o[30], o[86]).then(function(e) {
                                                var t;
                                                return t = e, o[88] = t[0], t
                                            })
                                        }, function(e) {
                                            return o[88] ? o[89] = !1 : o[89] = !0, o[89] ? t.sequence([function(e) {
                                                return (function(e) {
                                                    t.logger(e).mustfix(e)
                                                })("[EncryptedBackups][MEBCryptoUtils] Got null keys while deriving message list OPE key. Returning null blobish"), o[92] = "Got null keys while deriving message list OPE key. Returning null blobish", (function(e) {
                                                    t.logger(e).mustfix(e)
                                                })(["[EncryptedBackups][MEBCryptoUtils] ", "", o[92]].join("")), o[91] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBCryptoUtils", o[92], o[91], t.i64.cast([0, 3]))
                                            }, function(e) {
                                                return o[90] = void 0
                                            }]) : t.sequence([function(e) {
                                                return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), o[88], t.i64.cast([0, 0])).then(function(e) {
                                                    var t;
                                                    return t = e, o[91] = t[0], o[92] = t[1], t
                                                })
                                            }, function(e) {
                                                return o[90] = o[91]
                                            }])
                                        }, function(e) {
                                            return o[83] = o[90]
                                        }]) : t.sequence([function(e) {
                                            return t.i64.eq(o[62], t.i64.cast([0, 2])) ? t.sequence([function(e) {
                                                return o[87] = t.createArray(), o[92] = (o[87].push(t.i64.cast([0, 32])), o[87]), t.nativeOperation(n("LSGetBlobFromString.nop"), ["thread_ope_key", "_", o[74]].join("")).then(function(e) {
                                                    var t;
                                                    return t = e, o[88] = t[0], t
                                                })
                                            }, function(e) {
                                                return t.nativeOperation(n("LSCreateDerivedKeys.nop"), o[88], void 0, o[30], o[87]).then(function(e) {
                                                    var t;
                                                    return t = e, o[89] = t[0], t
                                                })
                                            }, function(e) {
                                                return o[89] ? o[90] = !1 : o[90] = !0, o[90] ? t.sequence([function(e) {
                                                    return (function(e) {
                                                        t.logger(e).mustfix(e)
                                                    })("[EncryptedBackups][MEBCryptoUtils] Got null keys while deriving message list OPE key. Returning null blobish"), o[93] = "Got null keys while deriving message list OPE key. Returning null blobish", (function(e) {
                                                        t.logger(e).mustfix(e)
                                                    })(["[EncryptedBackups][MEBCryptoUtils] ", "", o[93]].join("")), o[92] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBCryptoUtils", o[93], o[92], t.i64.cast([0, 3]))
                                                }, function(e) {
                                                    return o[91] = void 0
                                                }]) : t.sequence([function(e) {
                                                    return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), o[89], t.i64.cast([0, 0])).then(function(e) {
                                                        var t;
                                                        return t = e, o[92] = t[0], o[93] = t[1], t
                                                    })
                                                }, function(e) {
                                                    return o[91] = o[92]
                                                }])
                                            }, function(e) {
                                                return o[86] = o[91]
                                            }]) : t.resolve(o[86] = void 0)
                                        }, function(e) {
                                            return o[83] = o[86]
                                        }])
                                    }, function(e) {
                                        var r;
                                        return t.blobs.neq(o[83], void 0) ? t.sequence([function(e) {
                                            return o[86] = o[75].get("epoch_keys"), o[87] = o[86].get("epoch_anon_id"), o[88] = o[86].get("epoch_root_key"), o[89] = t.createArray(), o[104] = (o[89].push(t.i64.cast([0, 32])), o[89]), t.i64.ge(o[48], t.i64.cast([0, 3])) ? t.resolve(o[90] = void 0) : t.sequence([function(e) {
                                                return t.nativeOperation(n("LSGetBlobFromString.nop"), o[73]).then(function(e) {
                                                    var t;
                                                    return t = e, o[104] = t[0], t
                                                })
                                            }, function(e) {
                                                return o[90] = o[104]
                                            }])
                                        }, function(e) {
                                            return t.i64.ge(o[48], t.i64.cast([0, 4])) ? (o[104] = "_", o[91] = ["message_key_in_epoch", o[104], t.blobs.to_string(o[87]), o[104], "cipher_version", o[104], t.i64.to_string(o[48]), o[104], "thread", o[104], o[73] == null ? "" : o[73]].join("")) : (t.i64.ge(o[48], t.i64.cast([0, 3])) ? (o[105] = "_", o[104] = ["message_key_in_epoch", o[105], t.blobs.to_string(o[87]), o[105], "cipher_version", o[105], t.i64.to_string(o[48]), o[105], "thread", o[105], o[73] == null ? "" : o[73]].join("")) : (t.i64.ge(o[48], t.i64.cast([0, 2])) ? (o[106] = "_", o[105] = ["message_key_in_epoch", o[106], t.blobs.to_string(o[87]), o[106], "cipher_version", o[106], t.i64.to_string(o[48])].join("")) : o[105] = ["message_key_in_epoch", "_", t.blobs.to_string(o[87])].join(""), o[104] = o[105]), o[91] = o[104]), t.nativeOperation(n("LSGetBlobFromString.nop"), o[91]).then(function(e) {
                                                var t;
                                                return t = e, o[92] = t[0], t
                                            })
                                        }, function(e) {
                                            return t.nativeOperation(n("LSCreateDerivedKeys.nop"), o[92], o[90], o[88], o[89]).then(function(e) {
                                                var t;
                                                return t = e, o[93] = t[0], t
                                            })
                                        }, function(e) {
                                            return o[93] ? o[94] = !1 : o[94] = !0, o[94] ? t.resolve(o[95] = void 0) : t.sequence([function(e) {
                                                return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), o[93], t.i64.cast([0, 0])).then(function(e) {
                                                    var t;
                                                    return t = e, o[104] = t[0], o[105] = t[1], t
                                                })
                                            }, function(e) {
                                                return o[95] = o[104]
                                            }])
                                        }, function(e) {
                                            return t.filter(t.db.table(169).fetch(), function(e) {
                                                return t.blobs.eq(e.epochAnonIdBlob, t.blob("MA=="))
                                            }).next().then(function(e, n) {
                                                var r, a, i = e.done,
                                                    l = e.value;
                                                return i ? (o[104] = new t.Map, o[104].set("error_msg", "Expected a nonempty query result"), o[104].set("code", t.i64.cast([0, 3])), o[104].set("src_line", "MEBEpochClientUtils.php:556 MEBEpochClientUtils::maybeEpochWithAnonIDFromPersistentEpochsTableDirectly()"), o[105] = t.createArray(), o[106] = (o[105].push(o[104]), o[105]), r = [void 0, o[105]], o[96] = r[0], o[97] = r[1]) : (n = l.item, o[104] = new t.Map, o[104].set("epoch_id", n.epochId), o[104].set("backup_id", n.backupId), o[104].set("epoch_anon_id_blob", n.epochAnonIdBlob), o[104].set("epoch_root_key_blob", n.epochRootKeyBlob), o[104].set("epoch_status", n.epochStatus), o[104].set("epoch_head", n.epochHead), o[104].set("authority_level", n.authorityLevel), a = [o[104], void 0], o[96] = a[0], o[97] = a[1])
                                            })
                                        }, function(e) {
                                            return o[99] = new t.Map, o[99].set("value", o[96]), o[99].set("errors", o[97]), o[100] = o[99].get("value"), o[100] !== void 0 ? t.sequence([function(e) {
                                                return o[104] = o[100].get("epoch_id"), o[105] = o[100].get("backup_id"), o[106] = o[100].get("epoch_anon_id_blob"), o[107] = o[100].get("epoch_root_key_blob"), o[108] = o[100].get("epoch_status"), o[109] = o[100].get("epoch_head"), o[110] = o[100].get("authority_level"), o[111] = t.createArray(), o[119] = (o[111].push(t.i64.cast([0, 32])), o[111]), t.nativeOperation(n("LSCreateDerivedKeys.nop"), t.blob("a2RmX2luZm86bWFpbGJveF9yb290X2tleT5zYWx0X21haWxib3hfcm9vdF9rZXlfdjI="), void 0, o[30], o[111]).then(function(e) {
                                                    var t;
                                                    return t = e, o[112] = t[0], t
                                                })
                                            }, function(e) {
                                                return o[112] !== void 0 ? t.sequence([function(e) {
                                                    return o[119] = t.i64.of_int32(o[112].length), t.i64.ge(o[119], t.i64.cast([0, 1])) ? t.sequence([function(e) {
                                                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), o[112], t.i64.cast([0, 0])).then(function(e) {
                                                            var t;
                                                            return t = e, o[121] = t[0], o[122] = t[1], t
                                                        })
                                                    }, function(e) {
                                                        return o[120] = o[121]
                                                    }]) : t.sequence([function(e) {
                                                        return (function(e) {
                                                            t.logger(e).mustfix(e)
                                                        })("[EncryptedBackups][MEBCryptoUtils] CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM."), o[122] = "CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM.", (function(e) {
                                                            t.logger(e).mustfix(e)
                                                        })(["[EncryptedBackups][MEBCryptoUtils] ", "", o[122]].join("")), o[121] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBCryptoUtils", o[122], o[121], t.i64.cast([0, 3]))
                                                    }, function(e) {
                                                        return o[120] = void 0
                                                    }])
                                                }, function(e) {
                                                    return o[113] = o[120]
                                                }]) : t.sequence([function(e) {
                                                    return (function(e) {
                                                        t.logger(e).mustfix(e)
                                                    })("[EncryptedBackups][MEBCryptoUtils] CreateDerivedKeys returned null. This should never happen; aborting dasm VM."), o[120] = "CreateDerivedKeys returned null. This should never happen; aborting dasm VM.", (function(e) {
                                                        t.logger(e).mustfix(e)
                                                    })(["[EncryptedBackups][MEBCryptoUtils] ", "", o[120]].join("")), o[119] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBCryptoUtils", o[120], o[119], t.i64.cast([0, 3]))
                                                }, function(e) {
                                                    return o[113] = void 0
                                                }])
                                            }, function(e) {
                                                return t.blobs.neq(o[113], void 0) ? o[114] = !0 : o[114] = !1, o[114] || ((function(e) {
                                                    t.logger(e).mustfix(e)
                                                })("LS::assert is failed. Attempting to coerce a null value to nonnull."), t.throw("LS::assert is failed. Attempting to coerce a null value to nonnull.")), o[115] = t.createArray(), o[119] = (o[115].push(t.i64.cast([0, 32])), o[115]), t.nativeOperation(n("LSCreateDerivedKeys.nop"), t.blob("a2RmX2luZm86bWFpbGJveF9yb290X2tleT5tYWlsYm94X3Jvb3Rfa2V5X3Yy"), o[113], o[107], o[115]).then(function(e) {
                                                    var t;
                                                    return t = e, o[116] = t[0], t
                                                })
                                            }, function(e) {
                                                return o[116] !== void 0 ? t.sequence([function(e) {
                                                    return o[119] = t.i64.of_int32(o[116].length), t.i64.ge(o[119], t.i64.cast([0, 1])) ? t.sequence([function(e) {
                                                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), o[116], t.i64.cast([0, 0])).then(function(e) {
                                                            var t;
                                                            return t = e, o[121] = t[0], o[122] = t[1], t
                                                        })
                                                    }, function(e) {
                                                        return o[120] = o[121]
                                                    }]) : t.sequence([function(e) {
                                                        return (function(e) {
                                                            t.logger(e).mustfix(e)
                                                        })("[EncryptedBackups][MEBCryptoUtils] CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM."), o[122] = "CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM.", (function(e) {
                                                            t.logger(e).mustfix(e)
                                                        })(["[EncryptedBackups][MEBCryptoUtils] ", "", o[122]].join("")), o[121] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBCryptoUtils", o[122], o[121], t.i64.cast([0, 3]))
                                                    }, function(e) {
                                                        return o[120] = void 0
                                                    }])
                                                }, function(e) {
                                                    return o[117] = o[120]
                                                }]) : t.sequence([function(e) {
                                                    return (function(e) {
                                                        t.logger(e).mustfix(e)
                                                    })("[EncryptedBackups][MEBCryptoUtils] CreateDerivedKeys returned null. This should never happen; aborting dasm VM."), o[120] = "CreateDerivedKeys returned null. This should never happen; aborting dasm VM.", (function(e) {
                                                        t.logger(e).mustfix(e)
                                                    })(["[EncryptedBackups][MEBCryptoUtils] ", "", o[120]].join("")), o[119] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBCryptoUtils", o[120], o[119], t.i64.cast([0, 3]))
                                                }, function(e) {
                                                    return o[117] = void 0
                                                }])
                                            }, function(e) {
                                                return t.blobs.neq(o[117], void 0) ? o[118] = !0 : o[118] = !1, o[118] || ((function(e) {
                                                    t.logger(e).mustfix(e)
                                                })("LS::assert is failed. Attempting to coerce a null value to nonnull."), t.throw("LS::assert is failed. Attempting to coerce a null value to nonnull.")), o[101] = o[117]
                                            }]) : t.sequence([function(e) {
                                                return o[104] = o[99].get("errors"), o[105] = o[99].get("errors"), (function(e) {
                                                    t.logger(e).mustfix(e)
                                                })("[EncryptedBackups][MEBEpochClientUtils] Failed to get mailbox_root_key_v2: epoch 0 is not available."), o[107] = "Failed to get mailbox_root_key_v2: epoch 0 is not available.", (function(e) {
                                                    t.logger(e).mustfix(e)
                                                })(["[EncryptedBackups][MEBEpochClientUtils] ", "", o[107]].join("")), o[106] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBEpochClientUtils", o[107], o[106], t.i64.cast([0, 3]))
                                            }, function(e) {
                                                return o[101] = void 0
                                            }])
                                        }, function(e) {
                                            var r;
                                            return t.blobs.neq(o[95], void 0) ? t.sequence([function(e) {
                                                return t.blobs.neq(o[101], void 0) ? t.sequence([function(e) {
                                                    return o[110] = t.createArray(), o[114] = (o[110].push(t.i64.cast([0, 32])), o[110]), t.nativeOperation(n("LSCreateDerivedKeys.nop"), t.blob("a2RmX2luZm86bWFpbGJveF9yb290X2tleV92Mj5mYWxsYmFja19rZXk="), void 0, o[101], o[110]).then(function(e) {
                                                        var t;
                                                        return t = e, o[111] = t[0], t
                                                    })
                                                }, function(e) {
                                                    return o[111] !== void 0 ? t.sequence([function(e) {
                                                        return o[114] = t.i64.of_int32(o[111].length), t.i64.ge(o[114], t.i64.cast([0, 1])) ? t.sequence([function(e) {
                                                            return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), o[111], t.i64.cast([0, 0])).then(function(e) {
                                                                var t;
                                                                return t = e, o[116] = t[0], o[117] = t[1], t
                                                            })
                                                        }, function(e) {
                                                            return o[115] = o[116]
                                                        }]) : t.sequence([function(e) {
                                                            return (function(e) {
                                                                t.logger(e).mustfix(e)
                                                            })("[EncryptedBackups][MEBCryptoUtils] CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM."), o[117] = "CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM.", (function(e) {
                                                                t.logger(e).mustfix(e)
                                                            })(["[EncryptedBackups][MEBCryptoUtils] ", "", o[117]].join("")), o[116] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBCryptoUtils", o[117], o[116], t.i64.cast([0, 3]))
                                                        }, function(e) {
                                                            return o[115] = void 0
                                                        }])
                                                    }, function(e) {
                                                        return o[112] = o[115]
                                                    }]) : t.sequence([function(e) {
                                                        return (function(e) {
                                                            t.logger(e).mustfix(e)
                                                        })("[EncryptedBackups][MEBCryptoUtils] CreateDerivedKeys returned null. This should never happen; aborting dasm VM."), o[115] = "CreateDerivedKeys returned null. This should never happen; aborting dasm VM.", (function(e) {
                                                            t.logger(e).mustfix(e)
                                                        })(["[EncryptedBackups][MEBCryptoUtils] ", "", o[115]].join("")), o[114] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBCryptoUtils", o[115], o[114], t.i64.cast([0, 3]))
                                                    }, function(e) {
                                                        return o[112] = void 0
                                                    }])
                                                }, function(e) {
                                                    return t.blobs.neq(o[112], void 0) ? o[113] = !0 : o[113] = !1, o[113] || ((function(e) {
                                                        t.logger(e).mustfix(e)
                                                    })("LS::assert is failed. Attempting to coerce a null value to nonnull."), t.throw("LS::assert is failed. Attempting to coerce a null value to nonnull.")), o[104] = o[112]
                                                }]) : t.resolve(o[104] = void 0)
                                            }, function(e) {
                                                var n;
                                                return o[105] = o[86].get("epoch_root_key"), o[106] = o[86].get("epoch_anon_id"), o[107] = o[86].get("epoch_id"), o[108] = new t.Map, o[108].set("payload_key", o[95]), o[108].set("payload_fallback_key", o[104]), o[108].set("encryption_version", o[48]), o[108].set("epoch_root_key", o[105]), o[108].set("epoch_anon_id", o[106]), o[108].set("epoch_id", o[107]), o[109] = new t.Map, o[109].set("ope_key", o[83]), o[109].set("message_payload_encryption_keys", o[108]), o[109].set("ocmf_shared_key", o[31]), o[109].set("mailbox_base_salt", o[30]), o[109].set("mailbox_root_key_v2", o[101]), n = [o[109], void 0], o[102] = n[0], o[103] = n[1]
                                            }]) : t.resolve((o[104] = new t.Map, o[104].set("error_code", t.i64.cast([0, 26])), o[104].set("stored_procedure", "MEBKeyDeriver"), o[104].set("error_message", ""), r = [void 0, o[104]], o[102] = r[0], o[103] = r[1]))
                                        }, function(e) {
                                            var t;
                                            return t = [o[102], o[103]], o[84] = t[0], o[85] = t[1], t
                                        }]) : t.resolve((o[86] = new t.Map, o[86].set("error_code", t.i64.cast([0, 25])), o[86].set("stored_procedure", "MEBKeyDeriver"), o[86].set("error_message", ""), r = [void 0, o[86]], o[84] = r[0], o[85] = r[1]))
                                    }, function(e) {
                                        var t;
                                        return t = [o[84], o[85]], o[77] = t[0], o[78] = t[1], t
                                    }]) : t.resolve((r = [void 0, o[76]], o[77] = r[0], o[78] = r[1], r))
                                }, function(a) {
                                    return o[77] !== void 0 ? t.sequence([function(e) {
                                        return o[83] = o[55].get("backup_id"), o[84] = o[55].get("act_thread_id"), o[85] = o[55].get("timestamp"), o[86] = o[55].get("otid"), t.storedProcedure(n("LSEncryptIdentifiersV2"), o[62], o[63], o[83], o[84], t.i64.from_string(o[85]), o[86], o[77]).then(function(e) {
                                            var t;
                                            return t = e, o[87] = t[0], o[88] = t[1], t
                                        })
                                    }, function(a) {
                                        return o[87] !== void 0 ? t.sequence([function(r) {
                                            return o[93] = o[55].get("act_thread_id"), t.storedProcedure(n("LSLoadAndEncryptProtobufV2"), e[0], o[77], o[93]).then(function(e) {
                                                var t;
                                                return t = e, o[94] = t[0], o[95] = t[1], t
                                            })
                                        }, function(a) {
                                            return o[100] = t.i64.eq(o[64], t.i64.cast([0, 32])) || !1 || r("gkx")("5519") || !1, o[101] = o[94] !== void 0, o[100] && o[101] ? t.sequence([function(e) {
                                                return o[102] = o[55].get("act_thread_id"), o[103] = o[55].get("backup_id"), t.storedProcedure(n("LSDeriveValueSecretRefV2"), o[102], o[103], o[77]).then(function(e) {
                                                    var t;
                                                    return t = e, o[104] = t[0], o[105] = t[1], t
                                                })
                                            }, function(r) {
                                                return o[94] !== void 0 ? t.sequence([function(r) {
                                                    return o[104] !== void 0 ? t.sequence([function(e) {
                                                        return o[114] = o[104].get("value_secret_ref"), o[115] = o[87].get("act_thread_id_ocmf_partial"), o[116] = o[87].get("otid_ocmf_partial"), o[117] = o[87].get("timestamp_encrypted"), o[118] = new t.Map, o[118].set("list_key", o[115]), o[118].set("unique_key", o[116]), o[118].set("sort_key", o[117]), o[119] = void 0, o[120] = new t.Map, o[120].set("list_item_id", o[118]), o[120].set("list_item", o[119]), o[120].set("action_type", o[62]), o[121] = o[55].get("timestamp"), o[122] = o[55].get("otid"), o[123] = o[55].get("act_thread_id"), o[124] = o[55].get("supplemental_otid"), o[125] = o[55].get("deletion_otid"), o[126] = new t.Map, o[126].set("timestamp", o[121]), o[126].set("otid", o[122]), o[126].set("wa_thread_id", t.i64.from_string(o[123])), o[126].set("supplemental_otid", o[124]), o[126].set("deletion_otid", o[125]), o[127] = o[77].get("mailbox_base_salt"), t.nativeOperation(n("LSBase64Encode.nop"), o[127]).then(function(e) {
                                                            var t;
                                                            return t = e, o[128] = t[0], t
                                                        })
                                                    }, function(e) {
                                                        return o[129] = o[77].get("ocmf_shared_key"), t.nativeOperation(n("LSBase64Encode.nop"), o[129]).then(function(e) {
                                                            var t;
                                                            return t = e, o[130] = t[0], t
                                                        })
                                                    }, function(e) {
                                                        return o[131] = new t.Map, o[131].set("mailbox_root_key", o[128] == null ? "" : o[128]), o[131].set("ocmf_client_state_blob", o[130] == null ? "" : o[130]), o[132] = o[87].get("backup_id_ocmf_partial"), o[133] = o[77].get("message_payload_encryption_keys"), o[134] = o[133].get("epoch_id"), o[135] = o[77].get("message_payload_encryption_keys"), o[136] = o[135].get("encryption_version"), o[151] = o[69] == null ? "" : o[69], o[137] = new t.Map, o[137].set("mailbox_partial_id", o[132]), o[137].set("action", o[120]), o[137].set("device_id", o[35]), o[137].set("echo_version", t.i64.cast([0, 0])), o[137].set("epoch_id", o[134]), o[137].set("trace_id", void 0), o[137].set("encryption_version", o[136]), o[137].set("is_thread", t.i64.eq(o[63], t.i64.cast([0, 2]))), o[137].set("raw_identifiers", o[126]), o[137].set("raw_tokens", o[131]), o[137].set("request_id", o[151]), o[137].set("tam_thread_subtype", o[70] == null ? t.i64.cast([0, 0]) : o[70]), o[137].set("is_instamadillo", o[71] == null ? !1 : o[71]), o[137].set("should_run_device_creation_timestamp_sync", o[65]), o[137].set("value_secret_ref", o[114]), o[137].set("empty_echo_payload_reason", t.i64.cast([0, 1])), o[94] !== void 0 ? t.sequence([function(e) {
                                                            return o[152] = o[94].get("supplemental_data_encrypted"), o[152] !== void 0 ? t.sequence([function(e) {
                                                                return o[154] = o[94].get("protobuf_encrypted"), o[155] = o[94].get("backup_action"), o[156] = o[94].get("timestamp_ms"), o[157] = o[152].get("sk_ciphertext"), t.nativeOperation(n("LSBase64Encode.nop"), o[157]).then(function(e) {
                                                                    var t;
                                                                    return t = e, o[158] = t[0], t
                                                                })
                                                            }, function(e) {
                                                                return o[159] = o[152].get("sk_hash"), t.nativeOperation(n("LSBase64Encode.nop"), o[159]).then(function(e) {
                                                                    var t;
                                                                    return t = e, o[160] = t[0], t
                                                                })
                                                            }, function(e) {
                                                                return o[161] = o[94].get("message_tags"), o[162] = o[94].get("maybe_ooo_supplemental_upload"), o[163] = new t.Map, o[163].set("supplementary_data_key", void 0), o[163].set("encrypted_protobuf", o[154]), o[163].set("key_value_backup_action", o[155]), o[163].set("protobuf_ts_ms", o[156]), o[163].set("supplemental_key_ciphertext", o[158]), o[163].set("supplemental_key_hash", o[160]), o[163].set("message_tags", o[161]), o[163].set("maybe_ooo_supplemental_upload", o[162]), o[153] = o[163]
                                                            }]) : t.resolve((o[154] = o[94].get("protobuf_encrypted"), o[155] = o[94].get("backup_action"), o[156] = o[94].get("timestamp_ms"), o[157] = o[94].get("message_tags"), o[158] = new t.Map, o[158].set("supplementary_data_key", void 0), o[158].set("encrypted_protobuf", o[154]), o[158].set("key_value_backup_action", o[155]), o[158].set("protobuf_ts_ms", o[156]), o[158].set("message_tags", o[157]), o[153] = o[158]))
                                                        }, function(e) {
                                                            return o[137].set("key_value_backup_payload", o[153])
                                                        }]) : t.resolve()
                                                    }, function(e) {
                                                        return o[66] !== void 0 ? t.resolve(o[137].set("attachment_backup_payload", o[66])) : ((function(e) {
                                                            t.logger(e).info(e)
                                                        })("[EncryptedBackups][LSEncryptedBackupsSerializeBackupPayloadV2StoredProcedure] attachment_payload is null."), o[152] = ["payload_null", ".", t.i64.to_string(o[72]) == null ? "null" : t.i64.to_string(o[72])].join(""), o[6] !== void 0 && o[152] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "attachment_info", o[152]) : t.resolve())
                                                    }, function(e) {
                                                        return o[151] !== void 0 ? t.nativeOperation(n("LSLogWebQpl.nop"), o[151], t.i64.cast([0, 521481602]), "upload_start", t.i64.cast([0, 0]), void 0, void 0) : t.resolve()
                                                    }, function(n) {
                                                        return o[138] = t.toJSON(o[137]), t.db.table(2).fetch([
                                                            [
                                                                [e[0]]
                                                            ]
                                                        ]).next().then(function(n, r) {
                                                            var a, i, l = n.done,
                                                                s = n.value;
                                                            return l ? (o[152] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[153] = void 0 : o[153] = o[67], a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[152], t.i64.cast([0, 1e6])), o[19]), o[153]], o[139] = a[0], o[140] = a[1], o[141] = a[2], o[142] = a[3], o[143] = a[4], o[144] = a[5], o[145] = a[6]) : (r = s.item, o[152] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[153] = void 0 : o[153] = o[67], i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[152], t.i64.cast([0, 1e6])), o[19]), o[153]], o[139] = i[0], o[140] = i[1], o[141] = i[2], o[142] = i[3], o[143] = i[4], o[144] = i[5], o[145] = i[6])
                                                        })
                                                    }, function(e) {
                                                        return o[147] = new t.Map, o[147].set("task_id", o[139]), o[147].set("queue_name", o[140]), o[147].set("enqueue_timestamp_ms", o[141]), o[147].set("priority", o[142]), o[147].set("first_executed_timestamp_ms", o[143]), o[147].set("execution_time_ns", o[144]), o[147].set("echo_encoding_execution_time_ns", o[145]), o[148] = new t.Map, o[148].set("task_metadata", o[147]), o[148].set("action_type", o[62]), o[148].set("content_type", o[63]), o[148].set("identifiers", void 0), o[148].set("identifiers_v2", o[55]), o[148].set("task_creation_source", void 0), o[148].set("message_payload_source", t.i64.cast([0, 2])), t.resolve()
                                                    }, function(e) {
                                                        return t.resolve()
                                                    }, function(e) {
                                                        return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !0) : t.resolve()
                                                    }, function(e) {
                                                        var n;
                                                        return o[149] = new t.Map, o[149].set("payload", o[138]), o[150] = t.createArray(), o[152] = (o[150].push(void 0), o[150]), n = [o[149], void 0, o[148], o[150]], o[110] = n[0], o[111] = n[1], o[112] = n[2], o[113] = n[3]
                                                    }]) : t.sequence([function(n) {
                                                        return t.db.table(2).fetch([
                                                            [
                                                                [e[0]]
                                                            ]
                                                        ]).next().then(function(n, r) {
                                                            var a, i, l = n.done,
                                                                s = n.value;
                                                            return l ? (o[125] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[126] = void 0 : o[126] = o[67], a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[125], t.i64.cast([0, 1e6])), o[19]), o[126]], o[114] = a[0], o[115] = a[1], o[116] = a[2], o[117] = a[3], o[118] = a[4], o[119] = a[5], o[120] = a[6]) : (r = s.item, o[125] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[126] = void 0 : o[126] = o[67], i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[125], t.i64.cast([0, 1e6])), o[19]), o[126]], o[114] = i[0], o[115] = i[1], o[116] = i[2], o[117] = i[3], o[118] = i[4], o[119] = i[5], o[120] = i[6])
                                                        })
                                                    }, function(e) {
                                                        return o[122] = new t.Map, o[122].set("task_id", o[114]), o[122].set("queue_name", o[115]), o[122].set("enqueue_timestamp_ms", o[116]), o[122].set("priority", o[117]), o[122].set("first_executed_timestamp_ms", o[118]), o[122].set("execution_time_ns", o[119]), o[122].set("echo_encoding_execution_time_ns", o[120]), o[123] = new t.Map, o[123].set("task_metadata", o[122]), o[123].set("action_type", o[62]), o[123].set("content_type", o[63]), o[123].set("identifiers", void 0), o[123].set("identifiers_v2", o[55]), o[123].set("task_creation_source", void 0), o[123].set("message_payload_source", t.i64.cast([0, 2])), o[105] !== void 0 ? (o[125] = o[105].get("stored_procedure"), o[126] = o[105].get("error_code"), o[127] = o[105].get("error_message"), o[128] = ".", o[129] = [o[125], o[128], t.i64.to_string(o[126]), o[128], o[127]].join(""), o[6] !== void 0 && o[129] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[129]) : t.resolve()) : t.resolve()
                                                    }, function(e) {
                                                        return t.resolve()
                                                    }, function(e) {
                                                        return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !1) : t.resolve()
                                                    }, function(e) {
                                                        var n;
                                                        return o[124] = t.createArray(), o[125] = (o[124].push(void 0), o[124]), n = [void 0, o[105], o[123], o[124]], o[110] = n[0], o[111] = n[1], o[112] = n[2], o[113] = n[3]
                                                    }])
                                                }, function(e) {
                                                    var t;
                                                    return t = [o[110], o[111], o[112], o[113]], o[106] = t[0], o[107] = t[1], o[108] = t[2], o[109] = t[3], t
                                                }]) : t.sequence([function(n) {
                                                    return t.db.table(2).fetch([
                                                        [
                                                            [e[0]]
                                                        ]
                                                    ]).next().then(function(n, r) {
                                                        var a, i, l = n.done,
                                                            s = n.value;
                                                        return l ? (o[121] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[122] = void 0 : o[122] = o[67], a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[121], t.i64.cast([0, 1e6])), o[19]), o[122]], o[110] = a[0], o[111] = a[1], o[112] = a[2], o[113] = a[3], o[114] = a[4], o[115] = a[5], o[116] = a[6]) : (r = s.item, o[121] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[122] = void 0 : o[122] = o[67], i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[121], t.i64.cast([0, 1e6])), o[19]), o[122]], o[110] = i[0], o[111] = i[1], o[112] = i[2], o[113] = i[3], o[114] = i[4], o[115] = i[5], o[116] = i[6])
                                                    })
                                                }, function(e) {
                                                    return o[118] = new t.Map, o[118].set("task_id", o[110]), o[118].set("queue_name", o[111]), o[118].set("enqueue_timestamp_ms", o[112]), o[118].set("priority", o[113]), o[118].set("first_executed_timestamp_ms", o[114]), o[118].set("execution_time_ns", o[115]), o[118].set("echo_encoding_execution_time_ns", o[116]), o[119] = new t.Map, o[119].set("task_metadata", o[118]), o[119].set("action_type", o[62]), o[119].set("content_type", o[63]), o[119].set("identifiers", void 0), o[119].set("identifiers_v2", o[55]), o[119].set("task_creation_source", void 0), o[119].set("message_payload_source", t.i64.cast([0, 2])), t.resolve()
                                                }, function(e) {
                                                    return o[95] !== void 0 ? (o[121] = o[95].get("stored_procedure"), o[122] = o[95].get("error_code"), o[123] = o[95].get("error_message"), o[124] = ".", o[125] = [o[121], o[124], t.i64.to_string(o[122]), o[124], o[123]].join(""), o[6] !== void 0 && o[125] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[125]) : t.resolve()) : t.resolve()
                                                }, function(e) {
                                                    return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !1) : t.resolve()
                                                }, function(e) {
                                                    var n;
                                                    return o[120] = t.createArray(), o[121] = (o[120].push(o[95]), o[120]), n = [void 0, void 0, o[119], o[120]], o[106] = n[0], o[107] = n[1], o[108] = n[2], o[109] = n[3]
                                                }])
                                            }, function(e) {
                                                var t;
                                                return t = [o[106], o[107], o[108], o[109]], o[96] = t[0], o[97] = t[1], o[98] = t[2], o[99] = t[3], t
                                            }]) : t.sequence([function(r) {
                                                return o[100] === !0 && o[101] === !1 ? t.sequence([function(n) {
                                                    return t.db.table(2).fetch([
                                                        [
                                                            [e[0]]
                                                        ]
                                                    ]).next().then(function(n, r) {
                                                        var a, i, l = n.done,
                                                            s = n.value;
                                                        return l ? (o[117] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[118] = void 0 : o[118] = o[67], a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[117], t.i64.cast([0, 1e6])), o[19]), o[118]], o[106] = a[0], o[107] = a[1], o[108] = a[2], o[109] = a[3], o[110] = a[4], o[111] = a[5], o[112] = a[6]) : (r = s.item, o[117] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[118] = void 0 : o[118] = o[67], i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[117], t.i64.cast([0, 1e6])), o[19]), o[118]], o[106] = i[0], o[107] = i[1], o[108] = i[2], o[109] = i[3], o[110] = i[4], o[111] = i[5], o[112] = i[6])
                                                    })
                                                }, function(e) {
                                                    return o[114] = new t.Map, o[114].set("task_id", o[106]), o[114].set("queue_name", o[107]), o[114].set("enqueue_timestamp_ms", o[108]), o[114].set("priority", o[109]), o[114].set("first_executed_timestamp_ms", o[110]), o[114].set("execution_time_ns", o[111]), o[114].set("echo_encoding_execution_time_ns", o[112]), o[115] = new t.Map, o[115].set("task_metadata", o[114]), o[115].set("action_type", o[62]), o[115].set("content_type", o[63]), o[115].set("identifiers", void 0), o[115].set("identifiers_v2", o[55]), o[115].set("task_creation_source", void 0), o[115].set("message_payload_source", t.i64.cast([0, 2])), t.resolve()
                                                }, function(e) {
                                                    return o[95] !== void 0 ? (o[117] = o[95].get("stored_procedure"), o[118] = o[95].get("error_code"), o[119] = o[95].get("error_message"), o[120] = ".", o[121] = [o[117], o[120], t.i64.to_string(o[118]), o[120], o[119]].join(""), o[6] !== void 0 && o[121] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[121]) : t.resolve()) : t.resolve()
                                                }, function(e) {
                                                    return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !1) : t.resolve()
                                                }, function(e) {
                                                    var n;
                                                    return o[116] = t.createArray(), o[117] = (o[116].push(o[95]), o[116]), n = [void 0, void 0, o[115], o[116]], o[102] = n[0], o[103] = n[1], o[104] = n[2], o[105] = n[3]
                                                }]) : t.sequence([function(r) {
                                                    var a, i, l, s;
                                                    return t.i64.eq(o[62], t.i64.cast([0, 1])) ? (o[114] = o[68] === "" ? void 0 : o[68], o[114] !== void 0 ? (a = [o[114], void 0], o[112] = a[0], o[113] = a[1]) : (o[115] = new t.Map, o[115].set("error_code", t.i64.cast([0, 30])), o[115].set("stored_procedure", "LSEncryptedBackupsSerializeBackupPayloadV2StoredProcedure"), o[115].set("error_message", ""), i = [void 0, o[115]], o[112] = i[0], o[113] = i[1]), l = [o[112], o[113]], o[106] = l[0], o[107] = l[1]) : (s = ["", void 0], o[106] = s[0], o[107] = s[1]), o[106] !== void 0 ? t.sequence([function(e) {
                                                        var r;
                                                        return t.i64.eq(o[62], t.i64.cast([0, 1])) ? t.sequence([function(e) {
                                                            return o[118] = o[55].get("backup_id"), o[119] = o[55].get("act_thread_id"), t.storedProcedure(n("LSEncryptMessagePayloadV2"), o[118], o[119], o[77], o[106]).then(function(e) {
                                                                var t;
                                                                return t = e, o[120] = t[0], o[121] = t[1], t
                                                            })
                                                        }, function(e) {
                                                            var t;
                                                            return t = [o[120], o[121]], o[112] = t[0], o[113] = t[1], t
                                                        }]) : t.resolve((o[118] = new t.Map, o[118].set("encrypted_message_payload", ""), o[118].set("value_secret_ref", ""), r = [o[118], void 0], o[112] = r[0], o[113] = r[1]))
                                                    }, function(r) {
                                                        return o[112] !== void 0 ? t.sequence([function(e) {
                                                            return o[94] !== void 0 && t.i64.eq(o[62], t.i64.cast([0, 2])) ? t.sequence([function(e) {
                                                                return o[156] = o[55].get("act_thread_id"), o[157] = o[55].get("backup_id"), t.storedProcedure(n("LSDeriveValueSecretRefV2"), o[156], o[157], o[77]).then(function(e) {
                                                                    var t;
                                                                    return t = e, o[158] = t[0], o[159] = t[1], t
                                                                })
                                                            }, function(e) {
                                                                return o[158] !== void 0 ? (o[161] = o[158].get("value_secret_ref"), o[160] = o[161]) : o[160] = "", o[118] = o[160]
                                                            }]) : t.resolve(o[118] = "")
                                                        }, function(e) {
                                                            return o[119] = o[87].get("act_thread_id_ocmf_partial"), o[120] = o[87].get("otid_ocmf_partial"), o[121] = o[87].get("timestamp_encrypted"), o[122] = new t.Map, o[122].set("list_key", o[119]), o[122].set("unique_key", o[120]), o[122].set("sort_key", o[121]), o[112] !== void 0 ? (o[156] = o[112].get("encrypted_message_payload"), o[157] = o[112].get("value_secret_ref"), o[158] = new t.Map, o[158].set("value", o[156]), o[158].set("value_secret_ref", o[157]), o[123] = o[158]) : o[123] = void 0, o[124] = new t.Map, o[124].set("list_item_id", o[122]), o[124].set("list_item", o[123]), o[124].set("action_type", o[62]), o[125] = o[55].get("timestamp"), o[126] = o[55].get("otid"), o[127] = o[55].get("act_thread_id"), o[128] = o[55].get("supplemental_otid"), o[129] = o[55].get("deletion_otid"), o[130] = new t.Map, o[130].set("timestamp", o[125]), o[130].set("otid", o[126]), o[130].set("wa_thread_id", t.i64.from_string(o[127])), o[130].set("supplemental_otid", o[128]), o[130].set("deletion_otid", o[129]), o[131] = o[77].get("mailbox_base_salt"), t.nativeOperation(n("LSBase64Encode.nop"), o[131]).then(function(e) {
                                                                var t;
                                                                return t = e, o[132] = t[0], t
                                                            })
                                                        }, function(e) {
                                                            return o[133] = o[77].get("ocmf_shared_key"), t.nativeOperation(n("LSBase64Encode.nop"), o[133]).then(function(e) {
                                                                var t;
                                                                return t = e, o[134] = t[0], t
                                                            })
                                                        }, function(e) {
                                                            return o[135] = new t.Map, o[135].set("mailbox_root_key", o[132] == null ? "" : o[132]), o[135].set("ocmf_client_state_blob", o[134] == null ? "" : o[134]), o[136] = o[87].get("backup_id_ocmf_partial"), o[137] = o[77].get("message_payload_encryption_keys"), o[138] = o[137].get("epoch_id"), o[139] = o[77].get("message_payload_encryption_keys"), o[140] = o[139].get("encryption_version"), o[155] = o[69] == null ? "" : o[69], o[141] = new t.Map, o[141].set("mailbox_partial_id", o[136]), o[141].set("action", o[124]), o[141].set("device_id", o[35]), o[141].set("echo_version", t.i64.cast([0, 0])), o[141].set("epoch_id", o[138]), o[141].set("trace_id", void 0), o[141].set("encryption_version", o[140]), o[141].set("is_thread", t.i64.eq(o[63], t.i64.cast([0, 2]))), o[141].set("raw_identifiers", o[130]), o[141].set("raw_tokens", o[135]), o[141].set("request_id", o[155]), o[141].set("tam_thread_subtype", o[70] == null ? t.i64.cast([0, 0]) : o[70]), o[141].set("is_instamadillo", o[71] == null ? !1 : o[71]), o[141].set("should_run_device_creation_timestamp_sync", o[65]), o[141].set("value_secret_ref", o[118]), o[94] !== void 0 ? t.sequence([function(e) {
                                                                return o[156] = o[94].get("supplemental_data_encrypted"), o[156] !== void 0 ? t.sequence([function(e) {
                                                                    return o[158] = o[94].get("protobuf_encrypted"), o[159] = o[94].get("backup_action"), o[160] = o[94].get("timestamp_ms"), o[161] = o[156].get("sk_ciphertext"), t.nativeOperation(n("LSBase64Encode.nop"), o[161]).then(function(e) {
                                                                        var t;
                                                                        return t = e, o[162] = t[0], t
                                                                    })
                                                                }, function(e) {
                                                                    return o[163] = o[156].get("sk_hash"), t.nativeOperation(n("LSBase64Encode.nop"), o[163]).then(function(e) {
                                                                        var t;
                                                                        return t = e, o[164] = t[0], t
                                                                    })
                                                                }, function(e) {
                                                                    return o[165] = o[94].get("message_tags"), o[166] = o[94].get("maybe_ooo_supplemental_upload"), o[167] = new t.Map, o[167].set("supplementary_data_key", void 0), o[167].set("encrypted_protobuf", o[158]), o[167].set("key_value_backup_action", o[159]), o[167].set("protobuf_ts_ms", o[160]), o[167].set("supplemental_key_ciphertext", o[162]), o[167].set("supplemental_key_hash", o[164]), o[167].set("message_tags", o[165]), o[167].set("maybe_ooo_supplemental_upload", o[166]), o[157] = o[167]
                                                                }]) : t.resolve((o[158] = o[94].get("protobuf_encrypted"), o[159] = o[94].get("backup_action"), o[160] = o[94].get("timestamp_ms"), o[161] = o[94].get("message_tags"), o[162] = new t.Map, o[162].set("supplementary_data_key", void 0), o[162].set("encrypted_protobuf", o[158]), o[162].set("key_value_backup_action", o[159]), o[162].set("protobuf_ts_ms", o[160]), o[162].set("message_tags", o[161]), o[157] = o[162]))
                                                            }, function(e) {
                                                                return o[141].set("key_value_backup_payload", o[157])
                                                            }]) : t.resolve()
                                                        }, function(e) {
                                                            return o[66] !== void 0 ? t.resolve(o[141].set("attachment_backup_payload", o[66])) : ((function(e) {
                                                                t.logger(e).info(e)
                                                            })("[EncryptedBackups][LSEncryptedBackupsSerializeBackupPayloadV2StoredProcedure] attachment_payload is null."), o[156] = ["payload_null", ".", t.i64.to_string(o[72]) == null ? "null" : t.i64.to_string(o[72])].join(""), o[6] !== void 0 && o[156] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "attachment_info", o[156]) : t.resolve())
                                                        }, function(e) {
                                                            return o[155] !== void 0 ? t.nativeOperation(n("LSLogWebQpl.nop"), o[155], t.i64.cast([0, 521481602]), "upload_start", t.i64.cast([0, 0]), void 0, void 0) : t.resolve()
                                                        }, function(n) {
                                                            return o[142] = t.toJSON(o[141]), t.db.table(2).fetch([
                                                                [
                                                                    [e[0]]
                                                                ]
                                                            ]).next().then(function(n, r) {
                                                                var a, i, l = n.done,
                                                                    s = n.value;
                                                                return l ? (o[156] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[157] = void 0 : o[157] = o[67], a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[156], t.i64.cast([0, 1e6])), o[19]), o[157]], o[143] = a[0], o[144] = a[1], o[145] = a[2], o[146] = a[3], o[147] = a[4], o[148] = a[5], o[149] = a[6]) : (r = s.item, o[156] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[157] = void 0 : o[157] = o[67], i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[156], t.i64.cast([0, 1e6])), o[19]), o[157]], o[143] = i[0], o[144] = i[1], o[145] = i[2], o[146] = i[3], o[147] = i[4], o[148] = i[5], o[149] = i[6])
                                                            })
                                                        }, function(e) {
                                                            return o[151] = new t.Map, o[151].set("task_id", o[143]), o[151].set("queue_name", o[144]), o[151].set("enqueue_timestamp_ms", o[145]), o[151].set("priority", o[146]), o[151].set("first_executed_timestamp_ms", o[147]), o[151].set("execution_time_ns", o[148]), o[151].set("echo_encoding_execution_time_ns", o[149]), o[152] = new t.Map, o[152].set("task_metadata", o[151]), o[152].set("action_type", o[62]), o[152].set("content_type", o[63]), o[152].set("identifiers", void 0), o[152].set("identifiers_v2", o[55]), o[152].set("task_creation_source", void 0), o[152].set("message_payload_source", t.i64.cast([0, 2])), t.resolve()
                                                        }, function(e) {
                                                            return o[95] !== void 0 ? (o[156] = o[95].get("stored_procedure"), o[157] = o[95].get("error_code"), o[158] = o[95].get("error_message"), o[159] = ".", o[160] = [o[156], o[159], t.i64.to_string(o[157]), o[159], o[158]].join(""), o[6] !== void 0 && o[160] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[160]) : t.resolve()) : t.resolve()
                                                        }, function(e) {
                                                            return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !0) : t.resolve()
                                                        }, function(e) {
                                                            var n;
                                                            return o[153] = new t.Map, o[153].set("payload", o[142]), o[154] = t.createArray(), o[156] = (o[154].push(o[95]), o[154]), n = [o[153], void 0, o[152], o[154]], o[114] = n[0], o[115] = n[1], o[116] = n[2], o[117] = n[3]
                                                        }]) : t.sequence([function(n) {
                                                            return t.db.table(2).fetch([
                                                                [
                                                                    [e[0]]
                                                                ]
                                                            ]).next().then(function(n, r) {
                                                                var a, i, l = n.done,
                                                                    s = n.value;
                                                                return l ? (o[129] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[130] = void 0 : o[130] = o[67], a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[129], t.i64.cast([0, 1e6])), o[19]), o[130]], o[118] = a[0], o[119] = a[1], o[120] = a[2], o[121] = a[3], o[122] = a[4], o[123] = a[5], o[124] = a[6]) : (r = s.item, o[129] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[130] = void 0 : o[130] = o[67], i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[129], t.i64.cast([0, 1e6])), o[19]), o[130]], o[118] = i[0], o[119] = i[1], o[120] = i[2], o[121] = i[3], o[122] = i[4], o[123] = i[5], o[124] = i[6])
                                                            })
                                                        }, function(e) {
                                                            return o[126] = new t.Map, o[126].set("task_id", o[118]), o[126].set("queue_name", o[119]), o[126].set("enqueue_timestamp_ms", o[120]), o[126].set("priority", o[121]), o[126].set("first_executed_timestamp_ms", o[122]), o[126].set("execution_time_ns", o[123]), o[126].set("echo_encoding_execution_time_ns", o[124]), o[127] = new t.Map, o[127].set("task_metadata", o[126]), o[127].set("action_type", o[62]), o[127].set("content_type", o[63]), o[127].set("identifiers", void 0), o[127].set("identifiers_v2", o[55]), o[127].set("task_creation_source", void 0), o[127].set("message_payload_source", t.i64.cast([0, 2])), o[113] !== void 0 ? (o[129] = o[113].get("stored_procedure"), o[130] = o[113].get("error_code"), o[131] = o[113].get("error_message"), o[132] = ".", o[133] = [o[129], o[132], t.i64.to_string(o[130]), o[132], o[131]].join(""), o[6] !== void 0 && o[133] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[133]) : t.resolve()) : t.resolve()
                                                        }, function(e) {
                                                            return o[95] !== void 0 ? (o[129] = o[95].get("stored_procedure"), o[130] = o[95].get("error_code"), o[131] = o[95].get("error_message"), o[132] = ".", o[133] = [o[129], o[132], t.i64.to_string(o[130]), o[132], o[131]].join(""), o[6] !== void 0 && o[133] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[133]) : t.resolve()) : t.resolve()
                                                        }, function(e) {
                                                            return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !1) : t.resolve()
                                                        }, function(e) {
                                                            var n;
                                                            return o[128] = t.createArray(), o[129] = (o[128].push(o[95]), o[128]), n = [void 0, o[113], o[127], o[128]], o[114] = n[0], o[115] = n[1], o[116] = n[2], o[117] = n[3]
                                                        }])
                                                    }, function(e) {
                                                        var t;
                                                        return t = [o[114], o[115], o[116], o[117]], o[108] = t[0], o[109] = t[1], o[110] = t[2], o[111] = t[3], t
                                                    }]) : t.sequence([function(n) {
                                                        return t.db.table(2).fetch([
                                                            [
                                                                [e[0]]
                                                            ]
                                                        ]).next().then(function(n, r) {
                                                            var a, i, l = n.done,
                                                                s = n.value;
                                                            return l ? (o[123] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[124] = void 0 : o[124] = o[67], a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[123], t.i64.cast([0, 1e6])), o[19]), o[124]], o[112] = a[0], o[113] = a[1], o[114] = a[2], o[115] = a[3], o[116] = a[4], o[117] = a[5], o[118] = a[6]) : (r = s.item, o[123] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[124] = void 0 : o[124] = o[67], i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[123], t.i64.cast([0, 1e6])), o[19]), o[124]], o[112] = i[0], o[113] = i[1], o[114] = i[2], o[115] = i[3], o[116] = i[4], o[117] = i[5], o[118] = i[6])
                                                        })
                                                    }, function(e) {
                                                        return o[120] = new t.Map, o[120].set("task_id", o[112]), o[120].set("queue_name", o[113]), o[120].set("enqueue_timestamp_ms", o[114]), o[120].set("priority", o[115]), o[120].set("first_executed_timestamp_ms", o[116]), o[120].set("execution_time_ns", o[117]), o[120].set("echo_encoding_execution_time_ns", o[118]), o[121] = new t.Map, o[121].set("task_metadata", o[120]), o[121].set("action_type", o[62]), o[121].set("content_type", o[63]), o[121].set("identifiers", void 0), o[121].set("identifiers_v2", o[55]), o[121].set("task_creation_source", void 0), o[121].set("message_payload_source", t.i64.cast([0, 2])), o[107] !== void 0 ? (o[123] = o[107].get("stored_procedure"), o[124] = o[107].get("error_code"), o[125] = o[107].get("error_message"), o[126] = ".", o[127] = [o[123], o[126], t.i64.to_string(o[124]), o[126], o[125]].join(""), o[6] !== void 0 && o[127] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[127]) : t.resolve()) : t.resolve()
                                                    }, function(e) {
                                                        return o[95] !== void 0 ? (o[123] = o[95].get("stored_procedure"), o[124] = o[95].get("error_code"), o[125] = o[95].get("error_message"), o[126] = ".", o[127] = [o[123], o[126], t.i64.to_string(o[124]), o[126], o[125]].join(""), o[6] !== void 0 && o[127] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[127]) : t.resolve()) : t.resolve()
                                                    }, function(e) {
                                                        return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !1) : t.resolve()
                                                    }, function(e) {
                                                        var n;
                                                        return o[122] = t.createArray(), o[123] = (o[122].push(o[95]), o[122]), n = [void 0, o[107], o[121], o[122]], o[108] = n[0], o[109] = n[1], o[110] = n[2], o[111] = n[3]
                                                    }])
                                                }, function(e) {
                                                    var t;
                                                    return t = [o[108], o[109], o[110], o[111]], o[102] = t[0], o[103] = t[1], o[104] = t[2], o[105] = t[3], t
                                                }])
                                            }, function(e) {
                                                var t;
                                                return t = [o[102], o[103], o[104], o[105]], o[96] = t[0], o[97] = t[1], o[98] = t[2], o[99] = t[3], t
                                            }])
                                        }, function(e) {
                                            var t;
                                            return t = [o[96], o[97], o[98], o[99]], o[89] = t[0], o[90] = t[1], o[91] = t[2], o[92] = t[3], t
                                        }]) : t.sequence([function(n) {
                                            return t.db.table(2).fetch([
                                                [
                                                    [e[0]]
                                                ]
                                            ]).next().then(function(n, r) {
                                                var a, i, l = n.done,
                                                    s = n.value;
                                                return l ? (o[104] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[105] = void 0 : o[105] = o[67], a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[104], t.i64.cast([0, 1e6])), o[19]), o[105]], o[93] = a[0], o[94] = a[1], o[95] = a[2], o[96] = a[3], o[97] = a[4], o[98] = a[5], o[99] = a[6]) : (r = s.item, o[104] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[105] = void 0 : o[105] = o[67], i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[104], t.i64.cast([0, 1e6])), o[19]), o[105]], o[93] = i[0], o[94] = i[1], o[95] = i[2], o[96] = i[3], o[97] = i[4], o[98] = i[5], o[99] = i[6])
                                            })
                                        }, function(e) {
                                            return o[101] = new t.Map, o[101].set("task_id", o[93]), o[101].set("queue_name", o[94]), o[101].set("enqueue_timestamp_ms", o[95]), o[101].set("priority", o[96]), o[101].set("first_executed_timestamp_ms", o[97]), o[101].set("execution_time_ns", o[98]), o[101].set("echo_encoding_execution_time_ns", o[99]), o[102] = new t.Map, o[102].set("task_metadata", o[101]), o[102].set("action_type", o[62]), o[102].set("content_type", o[63]), o[102].set("identifiers", void 0), o[102].set("identifiers_v2", o[55]), o[102].set("task_creation_source", void 0), o[102].set("message_payload_source", t.i64.cast([0, 2])), o[88] !== void 0 ? (o[104] = o[88].get("stored_procedure"), o[105] = o[88].get("error_code"), o[106] = o[88].get("error_message"), o[107] = ".", o[108] = [o[104], o[107], t.i64.to_string(o[105]), o[107], o[106]].join(""), o[6] !== void 0 && o[108] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[108]) : t.resolve()) : t.resolve()
                                        }, function(e) {
                                            return t.resolve()
                                        }, function(e) {
                                            return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !1) : t.resolve()
                                        }, function(e) {
                                            var n;
                                            return o[103] = t.createArray(), o[104] = (o[103].push(void 0), o[103]), n = [void 0, o[88], o[102], o[103]], o[89] = n[0], o[90] = n[1], o[91] = n[2], o[92] = n[3]
                                        }])
                                    }, function(e) {
                                        var t;
                                        return t = [o[89], o[90], o[91], o[92]], o[79] = t[0], o[80] = t[1], o[81] = t[2], o[82] = t[3], t
                                    }]) : t.sequence([function(n) {
                                        return t.db.table(2).fetch([
                                            [
                                                [e[0]]
                                            ]
                                        ]).next().then(function(n, r) {
                                            var a, i, l = n.done,
                                                s = n.value;
                                            return l ? (o[94] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[95] = void 0 : o[95] = o[67], a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[94], t.i64.cast([0, 1e6])), o[19]), o[95]], o[83] = a[0], o[84] = a[1], o[85] = a[2], o[86] = a[3], o[87] = a[4], o[88] = a[5], o[89] = a[6]) : (r = s.item, o[94] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[95] = void 0 : o[95] = o[67], i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[94], t.i64.cast([0, 1e6])), o[19]), o[95]], o[83] = i[0], o[84] = i[1], o[85] = i[2], o[86] = i[3], o[87] = i[4], o[88] = i[5], o[89] = i[6])
                                        })
                                    }, function(e) {
                                        return o[91] = new t.Map, o[91].set("task_id", o[83]), o[91].set("queue_name", o[84]), o[91].set("enqueue_timestamp_ms", o[85]), o[91].set("priority", o[86]), o[91].set("first_executed_timestamp_ms", o[87]), o[91].set("execution_time_ns", o[88]), o[91].set("echo_encoding_execution_time_ns", o[89]), o[92] = new t.Map, o[92].set("task_metadata", o[91]), o[92].set("action_type", o[62]), o[92].set("content_type", o[63]), o[92].set("identifiers", void 0), o[92].set("identifiers_v2", o[55]), o[92].set("task_creation_source", void 0), o[92].set("message_payload_source", t.i64.cast([0, 2])), o[78] !== void 0 ? (o[94] = o[78].get("stored_procedure"), o[95] = o[78].get("error_code"), o[96] = o[78].get("error_message"), o[97] = ".", o[98] = [o[94], o[97], t.i64.to_string(o[95]), o[97], o[96]].join(""), o[6] !== void 0 && o[98] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[98]) : t.resolve()) : t.resolve()
                                    }, function(e) {
                                        return t.resolve()
                                    }, function(e) {
                                        return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !1) : t.resolve()
                                    }, function(e) {
                                        var n;
                                        return o[93] = t.createArray(), o[94] = (o[93].push(void 0), o[93]), n = [void 0, o[78], o[92], o[93]], o[79] = n[0], o[80] = n[1], o[81] = n[2], o[82] = n[3]
                                    }])
                                }, function(e) {
                                    var t;
                                    return t = [o[79], o[80], o[81], o[82]], o[58] = t[0], o[59] = t[1], o[60] = t[2], o[61] = t[3], t
                                }]) : t.sequence([function(n) {
                                    return t.db.table(2).fetch([
                                        [
                                            [e[0]]
                                        ]
                                    ]).next().then(function(n, r) {
                                        var a, i, l = n.done,
                                            s = n.value;
                                        return l ? (o[85] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[86] = void 0 : o[86] = o[67], a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[85], t.i64.cast([0, 1e6])), o[19]), o[86]], o[73] = a[0], o[74] = a[1], o[75] = a[2], o[76] = a[3], o[77] = a[4], o[78] = a[5], o[79] = a[6]) : (r = s.item, o[85] = t.i64.of_float(Date.now()), t.i64.eq(o[67], t.i64.cast([0, 0])) || t.i64.eq(o[67], void 0) ? o[86] = void 0 : o[86] = o[67], i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[85], t.i64.cast([0, 1e6])), o[19]), o[86]], o[73] = i[0], o[74] = i[1], o[75] = i[2], o[76] = i[3], o[77] = i[4], o[78] = i[5], o[79] = i[6])
                                    })
                                }, function(e) {
                                    return o[81] = new t.Map, o[81].set("task_id", o[73]), o[81].set("queue_name", o[74]), o[81].set("enqueue_timestamp_ms", o[75]), o[81].set("priority", o[76]), o[81].set("first_executed_timestamp_ms", o[77]), o[81].set("execution_time_ns", o[78]), o[81].set("echo_encoding_execution_time_ns", o[79]), o[82] = new t.Map, o[82].set("task_metadata", o[81]), o[82].set("action_type", o[62]), o[82].set("content_type", o[63]), o[82].set("identifiers", void 0), o[82].set("identifiers_v2", o[55]), o[82].set("task_creation_source", void 0), o[82].set("message_payload_source", t.i64.cast([0, 2])), o[83] = new t.Map, o[83].set("error_code", o[64]), o[83].set("stored_procedure", "LSEncryptedBackupsSerializeBackupPayloadV2StoredProcedure"), o[83].set("error_message", ""), o[83] !== void 0 ? (o[85] = o[83].get("stored_procedure"), o[86] = o[83].get("error_code"), o[87] = o[83].get("error_message"), o[88] = ".", o[89] = [o[85], o[88], t.i64.to_string(o[86]), o[88], o[87]].join(""), o[6] !== void 0 && o[89] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[89]) : t.resolve()) : t.resolve()
                                }, function(e) {
                                    return t.resolve()
                                }, function(e) {
                                    return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !1) : t.resolve()
                                }, function(e) {
                                    var n;
                                    return o[84] = t.createArray(), n = [void 0, o[83], o[82], o[84]], o[58] = n[0], o[59] = n[1], o[60] = n[2], o[61] = n[3]
                                }])
                            }, function(e) {
                                var t;
                                return t = [o[58], o[59], o[60], o[61]], o[50] = t[0], o[51] = t[1], o[52] = t[2], o[53] = t[3], t
                            }]))
                        })
                    }, function(e) {
                        var t;
                        return t = [o[50], o[51], o[52], o[53]], o[42] = t[0], o[43] = t[1], o[44] = t[2], o[45] = t[3], t
                    }]) : t.sequence([function(n) {
                        return t.db.table(2).fetch([
                            [
                                [e[0]]
                            ]
                        ]).next().then(function(n, r) {
                            var a, i, l = n.done,
                                s = n.value;
                            return l ? (o[58] = t.i64.of_float(Date.now()), a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[58], t.i64.cast([0, 1e6])), o[19]), void 0], o[46] = a[0], o[47] = a[1], o[48] = a[2], o[49] = a[3], o[50] = a[4], o[51] = a[5], o[52] = a[6]) : (r = s.item, o[58] = t.i64.of_float(Date.now()), i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[58], t.i64.cast([0, 1e6])), o[19]), void 0], o[46] = i[0], o[47] = i[1], o[48] = i[2], o[49] = i[3], o[50] = i[4], o[51] = i[5], o[52] = i[6])
                        })
                    }, function(e) {
                        return o[54] = new t.Map, o[54].set("task_id", o[46]), o[54].set("queue_name", o[47]), o[54].set("enqueue_timestamp_ms", o[48]), o[54].set("priority", o[49]), o[54].set("first_executed_timestamp_ms", o[50]), o[54].set("execution_time_ns", o[51]), o[54].set("echo_encoding_execution_time_ns", o[52]), o[55] = new t.Map, o[55].set("task_metadata", o[54]), o[55].set("action_type", void 0), o[55].set("content_type", void 0), o[55].set("identifiers", void 0), o[55].set("identifiers_v2", void 0), o[55].set("task_creation_source", void 0), o[55].set("message_payload_source", t.i64.cast([0, 2])), o[56] = new t.Map, o[56].set("error_code", t.i64.cast([0, 24])), o[56].set("stored_procedure", "LSEncryptedBackupsSerializeBackupPayloadV2StoredProcedure"), o[56].set("error_message", ""), o[56] !== void 0 ? (o[58] = o[56].get("stored_procedure"), o[59] = o[56].get("error_code"), o[60] = o[56].get("error_message"), o[61] = ".", o[62] = [o[58], o[61], t.i64.to_string(o[59]), o[61], o[60]].join(""), o[6] !== void 0 && o[62] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[62]) : t.resolve()) : t.resolve()
                    }, function(e) {
                        return t.resolve()
                    }, function(e) {
                        return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !1) : t.resolve()
                    }, function(e) {
                        var n;
                        return o[57] = t.createArray(), n = [void 0, o[56], o[55], o[57]], o[42] = n[0], o[43] = n[1], o[44] = n[2], o[45] = n[3]
                    }])
                }, function(e) {
                    var t;
                    return t = [o[42], o[43], o[44], o[45]], o[12] = t[0], o[13] = t[1], o[14] = t[2], o[15] = t[3], t
                }]) : t.sequence([function(n) {
                    return o[23] = o[10].get("errors"), o[24] = o[10].get("errors"), t.db.table(2).fetch([
                        [
                            [e[0]]
                        ]
                    ]).next().then(function(n, r) {
                        var a, i, l = n.done,
                            s = n.value;
                        return l ? (o[37] = t.i64.of_float(Date.now()), a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(o[37], t.i64.cast([0, 1e6])), o[19]), void 0], o[25] = a[0], o[26] = a[1], o[27] = a[2], o[28] = a[3], o[29] = a[4], o[30] = a[5], o[31] = a[6]) : (r = s.item, o[37] = t.i64.of_float(Date.now()), i = [e[0], r.queueName, r.enqueueTimestampMs, void 0, r.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(o[37], t.i64.cast([0, 1e6])), o[19]), void 0], o[25] = i[0], o[26] = i[1], o[27] = i[2], o[28] = i[3], o[29] = i[4], o[30] = i[5], o[31] = i[6])
                    })
                }, function(e) {
                    return o[33] = new t.Map, o[33].set("task_id", o[25]), o[33].set("queue_name", o[26]), o[33].set("enqueue_timestamp_ms", o[27]), o[33].set("priority", o[28]), o[33].set("first_executed_timestamp_ms", o[29]), o[33].set("execution_time_ns", o[30]), o[33].set("echo_encoding_execution_time_ns", o[31]), o[34] = new t.Map, o[34].set("task_metadata", o[33]), o[34].set("action_type", void 0), o[34].set("content_type", void 0), o[34].set("identifiers", void 0), o[34].set("identifiers_v2", void 0), o[34].set("task_creation_source", void 0), o[34].set("message_payload_source", t.i64.cast([0, 2])), o[35] = new t.Map, o[35].set("error_code", t.i64.cast([0, 1])), o[35].set("stored_procedure", "LSEncryptedBackupsSerializeBackupPayloadV2StoredProcedure"), o[35].set("error_message", ""), o[35] !== void 0 ? (o[37] = o[35].get("stored_procedure"), o[38] = o[35].get("error_code"), o[39] = o[35].get("error_message"), o[40] = ".", o[41] = [o[37], o[40], t.i64.to_string(o[38]), o[40], o[39]].join(""), o[6] !== void 0 && o[41] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 637746317]), o[6], "exception_error", o[41]) : t.resolve()) : t.resolve()
                }, function(e) {
                    return t.resolve()
                }, function(e) {
                    return o[6] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 637746317]), o[6], !1) : t.resolve()
                }, function(e) {
                    var n;
                    return o[36] = t.createArray(), n = [void 0, o[35], o[34], o[36]], o[12] = n[0], o[13] = n[1], o[14] = n[2], o[15] = n[3]
                }])
            }, function(e) {
                return o[16] = t.i64.of_float(Date.now()), o[17] = t.i64.random(), o[20] = "Finishing execution. Execution time: ", o[21] = t.i64.to_string(t.i64.sub(o[16], o[0])), o[22] = " ms", o[18] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][serializeBackupPayloadV2] ", o[18], o[20], o[18], o[21], o[18], o[22]].join("")), t.i64.eq(t.i64.mod_(o[17], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (o[23] = ",", o[24] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "serializeBackupPayloadV2", [o[20], o[23], o[21], o[23], o[22]].join(""), o[24], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var t;
                return t = [o[12], o[13], o[14], o[15]], a[0] = t[0], a[1] = t[1], a[2] = t[2], a[3] = t[3], t
            }])
        }, function(e) {
            return t.resolve(a)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsSerializeBackupPayloadV2StoredProcedure", e.__tables__ = ["pending_tasks", "secure_encrypted_backups_client_state", "pending_backups_context_v2", "pending_protobuf_backups_context", "secure_encrypted_backups_epochs"];
    var s = e;
    l.default = s
}), 98)
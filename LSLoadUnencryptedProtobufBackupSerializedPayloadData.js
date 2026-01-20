__d("LSLoadUnencryptedProtobufBackupSerializedPayloadData", ["LSLoadUnencryptedProtobufWithInputs", "LSLogMebClientEvent.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(n) {
                var o;
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][loadUnencryptedProtobufBackupSerializedPayloadData] Beginning execution."), r[1] = t.i64.of_float(Date.now()), r[18] = t.i64.mul(r[1], t.i64.cast([0, 1e6])), t.sequence([function(n) {
                    return t.db.table(2).fetch([
                        [
                            [e[0]]
                        ]
                    ]).next().then(function(n, o) {
                        var a, i, l = n.done,
                            s = n.value;
                        return l ? (r[30] = t.i64.of_float(Date.now()), a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(r[30], t.i64.cast([0, 1e6])), r[18]), void 0], r[22] = a[0], r[23] = a[1], r[24] = a[2], r[25] = a[3], r[26] = a[4], r[27] = a[5], r[28] = a[6]) : (o = s.item, r[30] = t.i64.of_float(Date.now()), i = [e[0], o.queueName, o.enqueueTimestampMs, o.priority, o.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(r[30], t.i64.cast([0, 1e6])), r[18]), void 0], r[22] = i[0], r[23] = i[1], r[24] = i[2], r[25] = i[3], r[26] = i[4], r[27] = i[5], r[28] = i[6])
                    })
                }, function(e) {
                    var t;
                    return t = [r[22], r[23], r[24], r[25], r[26], r[27], r[28]], r[2] = t[0], r[3] = t[1], r[4] = t[2], r[5] = t[3], r[6] = t[4], r[7] = t[5], r[8] = t[6], t
                }])
            }, function(o) {
                return r[9] = new t.Map, r[9].set("task_id", r[2]), r[9].set("queue_name", r[3]), r[9].set("enqueue_timestamp_ms", r[4]), r[9].set("priority", r[5]), r[9].set("first_executed_timestamp_ms", r[6]), r[9].set("execution_time_ns", r[7]), r[9].set("echo_encoding_execution_time_ns", r[8]), r[10] = new t.Map, r[10].set("task_metadata", r[9]), r[10].set("action_type", void 0), r[10].set("content_type", void 0), r[10].set("identifiers", void 0), r[10].set("identifiers_v2", void 0), r[10].set("task_creation_source", void 0), r[10].set("message_payload_source", t.i64.cast([0, 2])), t.filter(t.db.table(305).fetch(), function(n) {
                    return t.i64.eq(n.pendingBackupTaskId, e[0])
                }).next().then(function(o, a) {
                    var i, l = o.done,
                        s = o.value;
                    return l ? (r[22] = new t.Map, r[22].set("error_code", t.i64.cast([0, 5])), r[22].set("stored_procedure", "LSEncryptedBackupsLoadUnencryptedProtobufBackupSerializedPayloadDataStoredProcedure"), r[22].set("error_message", ""), i = [void 0, r[22], r[10]], r[11] = i[0], r[12] = i[1], r[13] = i[2]) : (a = s.item, t.sequence([function(n) {
                        var o;
                        return r[39] = a.actThreadId, r[40] = a.toplevelOfflineThreadingId, r[23] = a.messageTimestampMs, r[22] = new t.Map, r[22].set("backup_id", "openEbUploadGenericBackupId"), r[22].set("act_thread_id", r[39]), r[22].set("server_thread_id", r[39]), r[22].set("timestamp", t.i64.to_string(r[23])), r[22].set("otid", r[40]), r[24] = new t.Map, r[24].set("backup_id", "openEbUploadGenericBackupId"), r[24].set("act_thread_id", r[39]), r[24].set("timestamp", t.i64.to_string(r[23])), r[24].set("otid", r[40]), t.sequence([function(n) {
                            return t.db.table(2).fetch([
                                [
                                    [e[0]]
                                ]
                            ]).next().then(function(n, o) {
                                var a, i, l = n.done,
                                    s = n.value;
                                return l ? (r[49] = t.i64.of_float(Date.now()), a = [e[0], void 0, void 0, void 0, void 0, t.i64.sub(t.i64.mul(r[49], t.i64.cast([0, 1e6])), r[18]), void 0], r[41] = a[0], r[42] = a[1], r[43] = a[2], r[44] = a[3], r[45] = a[4], r[46] = a[5], r[47] = a[6]) : (o = s.item, r[49] = t.i64.of_float(Date.now()), i = [e[0], o.queueName, o.enqueueTimestampMs, o.priority, o.firstExecutedTimestampMs, t.i64.sub(t.i64.mul(r[49], t.i64.cast([0, 1e6])), r[18]), void 0], r[41] = i[0], r[42] = i[1], r[43] = i[2], r[44] = i[3], r[45] = i[4], r[46] = i[5], r[47] = i[6])
                            })
                        }, function(e) {
                            var t;
                            return t = [r[41], r[42], r[43], r[44], r[45], r[46], r[47]], r[25] = t[0], r[26] = t[1], r[27] = t[2], r[28] = t[3], r[29] = t[4], r[30] = t[5], r[31] = t[6], t
                        }])
                    }, function(e) {
                        return r[32] = new t.Map, r[32].set("task_id", r[25]), r[32].set("queue_name", r[26]), r[32].set("enqueue_timestamp_ms", r[27]), r[32].set("priority", r[28]), r[32].set("first_executed_timestamp_ms", r[29]), r[32].set("execution_time_ns", r[30]), r[32].set("echo_encoding_execution_time_ns", r[31]), r[33] = new t.Map, r[33].set("task_metadata", r[32]), r[33].set("action_type", void 0), r[33].set("content_type", void 0), r[33].set("identifiers", void 0), r[33].set("identifiers_v2", r[24]), r[33].set("task_creation_source", void 0), r[33].set("message_payload_source", t.i64.cast([0, 2])), t.storedProcedure(n("LSLoadUnencryptedProtobufWithInputs"), a.backupAction, r[39], r[40], a.supplementalKey, r[23], r[22]).then(function(e) {
                            var t;
                            return t = e, r[34] = t[0], r[35] = t[1], t
                        })
                    }, function(e) {
                        var n, o, i;
                        return r[34] !== void 0 ? (r[41] = new t.Map, r[41].set("unencrypted_protobuf_backup_payload", r[34]), r[41].set("message_identifiers", r[22]), r[41].set("attachment_backup_payload", a.attachmentPayload), r[41].set("sender_id", a.senderId), r[41].set("extra_data_for_eb_upload", void 0), n = [r[41], void 0, r[33]], r[36] = n[0], r[37] = n[1], r[38] = n[2]) : (o = [void 0, r[35], r[33]], r[36] = o[0], r[37] = o[1], r[38] = o[2]), i = [r[36], r[37], r[38]], r[11] = i[0], r[12] = i[1], r[13] = i[2]
                    }]))
                })
            }, function(e) {
                return r[15] = t.i64.of_float(Date.now()), r[16] = t.i64.random(), r[19] = "Finishing execution. Execution time: ", r[20] = t.i64.to_string(t.i64.sub(r[15], r[0])), r[21] = " ms", r[17] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][loadUnencryptedProtobufBackupSerializedPayloadData] ", r[17], r[19], r[17], r[20], r[17], r[21]].join("")), t.i64.eq(t.i64.mod_(r[16], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[22] = ",", r[23] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "loadUnencryptedProtobufBackupSerializedPayloadData", [r[19], r[22], r[20], r[22], r[21]].join(""), r[23], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var t;
                return t = [r[11], r[12], r[13]], o[0] = t[0], o[1] = t[1], o[2] = t[2], t
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsLoadUnencryptedProtobufBackupSerializedPayloadDataStoredProcedure", e.__tables__ = ["pending_tasks", "pending_protobuf_backups_context"], a.exports = e
}), null)
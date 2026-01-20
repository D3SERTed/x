__d("LSBeginHandlingSyncForSyncGroup", [], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            n = [],
            r = [];
        return t.sequence([function(o) {
            return t.sequence([function(r) {
                return t.db.table(1).fetch([
                    [
                        [e[0]]
                    ]
                ]).next().then(function(e, r) {
                    var o = e.done,
                        a = e.value;
                    return o ? n[0] = void 0 : (r = a.item, n[9] = new t.Map, n[9].set("group_id", r.groupId), n[9].set("current_cursor", r.currentCursor), n[9].set("sync_status", r.syncStatus), n[9].set("sync_params", r.syncParams), n[9].set("send_sync_params", r.sendSyncParams), n[9].set("min_time_to_sync_timestamp_ms", r.minTimeToSyncTimestampMs), n[9].set("can_ignore_timestamp", r.canIgnoreTimestamp), n[9].set("sync_channel", r.syncChannel), n[9].set("last_sync_request_timestamp_ms", r.lastSyncRequestTimestampMs), n[0] = n[9])
                })
            }, function(r) {
                var o;
                return n[0] ? n[2] = !1 : n[2] = !0, n[2] ? t.resolve((o = [e[0], void 0, t.i64.cast([0, 4]), void 0, !1], n[3] = o[0], n[4] = o[1], n[5] = o[2], n[6] = o[3], n[7] = o[4], o)) : t.sequence([function(e) {
                    return n[9] = n[0].get("group_id"), t.filter(t.db.table(3).fetch(), function(e) {
                        return t.i64.neq(e.epochId, void 0) && t.i64.eq(e.syncDatabaseId, n[9])
                    }).next().then(function(e, t) {
                        var r = e.done,
                            o = e.value;
                        return r ? n[10] = !1 : (t = o.item, n[10] = !0)
                    })
                }, function(r) {
                    var o;
                    return n[10] ? t.resolve((n[17] = n[0].get("group_id"), o = [n[17], void 0, t.i64.cast([0, 4]), void 0, !1], n[12] = o[0], n[13] = o[1], n[14] = o[2], n[15] = o[3], n[16] = o[4])) : t.sequence([function(r) {
                        return n[17] = t.i64.of_float(Date.now()), n[18] = n[0].get("min_time_to_sync_timestamp_ms"), n[19] = n[0].get("last_sync_request_timestamp_ms"), n[20] = n[0].get("can_ignore_timestamp"), n[20] && e[1] || t.i64.ge(n[17], n[18]) ? t.sequence([function(r) {
                            return e[1] ? t.resolve(n[28] = t.i64.cast([0, 0])) : t.sequence([function(e) {
                                return n[29] = n[0].get("group_id"), t.db.table(3).fetch([
                                    [
                                        ["", n[29]]
                                    ]
                                ]).next().then(function(e, r) {
                                    var o = e.done,
                                        a = e.value;
                                    return o ? n[30] = t.i64.cast([0, 0]) : (r = a.item, n[30] = r.failureCount)
                                })
                            }, function(e) {
                                return n[32] = t.i64.mul(t.i64.sub(t.i64.lsl_(t.i64.cast([0, 1]), t.i64.to_int32(t.i64.lt(t.i64.cast([0, 15]), n[30]) ? t.i64.cast([0, 15]) : n[30])), t.i64.cast([0, 1])), t.i64.cast([0, 500])), n[33] = t.i64.sub(t.i64.add(n[19] == null ? t.i64.cast([0, 0]) : n[19], t.i64.lt(n[32], t.i64.cast([0, 3e4])) ? n[32] : t.i64.cast([0, 3e4])), n[17]), n[28] = t.i64.gt(n[33], t.i64.cast([0, 0])) ? n[33] : t.i64.cast([0, 0])
                            }])
                        }, function(e) {
                            return n[21] = n[28]
                        }]) : t.resolve(n[21] = t.i64.sub(n[18], n[17]))
                    }, function(e) {
                        return n[22] = n[0].get("group_id"), t.i64.gt(n[21], t.i64.cast([0, 0])) ? t.sequence([function(e) {
                            return n[28] = t.i64.of_float(Date.now()), t.forEach(t.filter(t.db.table(3).fetch(), function(e) {
                                return t.i64.eq(e.syncDatabaseId, n[22])
                            }), function(e) {
                                var t = e.update,
                                    r = e.item;
                                return t({
                                    lastDelayedRequestTimestampMs: n[28]
                                })
                            })
                        }, function(e) {
                            var r;
                            return r = [n[22], n[21], t.i64.cast([0, 3]), void 0, !1], n[23] = r[0], n[24] = r[1], n[25] = r[2], n[26] = r[3], n[27] = r[4], r
                        }]) : t.sequence([function(e) {
                            return n[28] = t.i64.of_float(Date.now()), t.forEach(t.db.table(1).fetch([
                                [
                                    [n[22]]
                                ]
                            ]), function(e) {
                                var t = e.update,
                                    r = e.item;
                                return t({
                                    lastSyncRequestTimestampMs: n[28]
                                })
                            })
                        }, function(e) {
                            return n[29] = t.i64.of_float(Date.now()), t.forEach(t.filter(t.db.table(3).fetch(), function(e) {
                                return t.i64.eq(e.syncDatabaseId, n[22])
                            }), function(e) {
                                var t = e.update,
                                    r = e.item;
                                return t({
                                    lastSyncRequestTimestampMs: n[29]
                                })
                            })
                        }, function(e) {
                            return n[30] = n[0].get("group_id"), n[31] = t.i64.of_float(Date.now()), n[32] = t.i64.random(), n[45] = t.i64.and_(t.i64.or_(t.i64.lsl_(n[31], t.i64.to_int32(t.i64.cast([0, 22]))), t.i64.and_(n[32], t.i64.cast([0, 4194303]))), t.i64.cast([2147483647, 4294967295])), t.db.table(3).fetch([
                                [
                                    ["", n[30]]
                                ]
                            ]).next().then(function(e, r) {
                                var o = e.done,
                                    a = e.value;
                                return o ? t.db.table(3).add({
                                    syncDatabaseId: n[30],
                                    taskQueueName: "",
                                    failureCount: t.i64.cast([0, 0]),
                                    lastSentTimestampMs: t.i64.cast([0, 0]),
                                    lastSyncRequestTimestampMs: t.i64.cast([0, 0]),
                                    epochId: n[45]
                                }) : (r = a.item, t.forEach(t.db.table(3).fetch([
                                    [
                                        ["", n[30]]
                                    ]
                                ]), function(e) {
                                    var t = e.update,
                                        r = e.item;
                                    return t({
                                        epochId: n[45]
                                    })
                                }))
                            })
                        }, function(e) {
                            return n[34] = n[0].get("group_id"), t.db.table(3).fetch([
                                [
                                    ["", n[34]]
                                ]
                            ]).next().then(function(e, r) {
                                var o = e.done,
                                    a = e.value;
                                return o ? n[35] = t.i64.cast([0, 0]) : (r = a.item, n[35] = r.failureCount)
                            })
                        }, function(e) {
                            var r;
                            return n[37] = n[0].get("send_sync_params"), n[38] = n[0].get("sync_params"), n[39] = n[0].get("current_cursor"), n[40] = new t.Map, n[40].set("database", n[34]), n[40].set("version", t.i64.cast([-1, 4294967295])), n[40].set("epoch_id", n[45]), n[40].set("last_applied_cursor", n[39]), n[40].set("sync_params", n[37] ? n[38] : void 0), n[40].set("failure_count", t.i64.gt(n[35], t.i64.cast([0, 0])) ? n[35] : void 0), n[41] = n[0].get("current_cursor"), n[41] === void 0 ? n[42] = t.i64.cast([0, 1]) : n[42] = t.i64.cast([0, 2]), n[43] = new t.Map, n[43].set("type", n[42]), n[43].set("request_payload", n[40]), n[44] = n[0].get("sync_channel"), r = [n[30], void 0, t.i64.cast([0, 1]), n[43], t.i64.eq(n[44], t.i64.cast([0, 2]))], n[23] = r[0], n[24] = r[1], n[25] = r[2], n[26] = r[3], n[27] = r[4]
                        }])
                    }, function(e) {
                        var t;
                        return t = [n[23], n[24], n[25], n[26], n[27]], n[12] = t[0], n[13] = t[1], n[14] = t[2], n[15] = t[3], n[16] = t[4], t
                    }])
                }, function(e) {
                    var t;
                    return t = [n[12], n[13], n[14], n[15], n[16]], n[3] = t[0], n[4] = t[1], n[5] = t[2], n[6] = t[3], n[7] = t[4], t
                }])
            }, function(e) {
                return n[8] = new t.Map, n[8].set("sync_group_id", n[3]), n[8].set("next_sync_ms", n[4]), n[8].set("work_item_type", n[5]), n[8].set("network_payload", n[6]), n[8].set("skip_realtime_gateway", n[7]), r[0] = n[8]
            }])
        }, function(e) {
            return t.resolve(r)
        }])
    }
    e.__sproc_name__ = "LSCoreBeginHandlingSyncForSyncGroupStoredProcedure", e.__tables__ = ["sync_groups", "network_requests"], a.exports = e
}), null)
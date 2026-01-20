__d("LSTaskSerializerSendMessageV2", ["LSArrayGetObjectAt", "LSDeserializeFromJsonIntoDictionaryV2.nop", "LSSymmetricEncryptionCreateEncryptedString.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(o) {
                return t.db.table(31).fetch([
                    [
                        [e[0]]
                    ]
                ]).next().then(function(o, a) {
                    var i, l = o.done,
                        s = o.value;
                    return l ? (r[4] = t.createArray(), r[5] = (r[4].push("task ID not found"), r[4]), r[6] = (r[4].push(e[0]), r[4]), r[7] = t.toJSON(r[4]), (function(e) {
                        t.logger(e).mustfix(e)
                    })(r[7]), i = [void 0, void 0, void 0], r[0] = i[0], r[1] = i[1], r[2] = i[2]) : (a = s.item, t.sequence([function(o) {
                        return r[12] = a.offlineThreadingId, r[13] = a.messageId, r[11] = a.threadAttributionSource, r[9] = a.platformRef, r[10] = a.platformToken, r[8] = a.replySourceId, r[14] = a.replySourceType, r[23] = a.sendType, r[25] = a.markThreadRead, r[16] = a.initiatingSource, r[17] = a.skipUrlPreviewGen, r[19] = a.textHasLinks, r[20] = a.dataclassParams, r[21] = a.multitabEnv, r[22] = a.metadataDataclass, r[18] = a.richTextFormatType, r[24] = a.subthreadParentMessageId, r[15] = a.isExclusiveToSubthread, t.db.table(12).fetch([
                            [
                                [r[12]]
                            ], "optimistic"
                        ]).next().then(function(o, a) {
                            var i, l = o.done,
                                s = o.value;
                            return l ? (r[26] = t.createArray(), r[27] = (r[26].push("OTID not found"), r[26]), r[28] = (r[26].push(r[12]), r[26]), r[29] = t.toJSON(r[26]), (function(e) {
                                t.logger(e).mustfix(e)
                            })(r[29]), i = [void 0, void 0, void 0], r[4] = i[0], r[5] = i[1], r[6] = i[2]) : (a = s.item, t.sequence([function(o) {
                                return r[34] = a.text, r[30] = a.threadKey, r[35] = a.messageId, r[43] = a.senderId, r[32] = a.stickerId, r[37] = a.mentionOffsets, r[38] = a.mentionLengths, r[31] = a.mentionIds, r[39] = a.mentionTypes, r[42] = a.replyType, r[40] = a.isForwarded, r[36] = a.forwardScore, r[41] = a.hotEmojiSize, r[33] = a.metadataDataclass, t.db.table(9).fetch([
                                    [
                                        [r[30]]
                                    ]
                                ]).next().then(function(o, i) {
                                    var l, s = o.done,
                                        u = o.value;
                                    return s ? (r[44] = t.createArray(), r[45] = (r[44].push("thread not found"), r[44]), r[46] = (r[44].push(r[30]), r[44]), r[47] = t.toJSON(r[44]), (function(e) {
                                        t.logger(e).mustfix(e)
                                    })(r[47]), l = [void 0, void 0, void 0], r[26] = l[0], r[27] = l[1], r[28] = l[2]) : (i = u.item, t.sequence([function(n) {
                                        return r[51] = i.threadName, r[49] = i.threadKey, r[52] = i.mailboxType, r[50] = i.threadType, r[53] = i.capabilities, r[54] = i.capabilities2, r[55] = i.capabilities3, r[56] = i.capabilities4, r[57] = i.capabilities5, t.db.table(2).fetch([
                                            [
                                                [e[0]]
                                            ]
                                        ]).next().then(function(n, o) {
                                            var a = n.done,
                                                i = n.value;
                                            return a ? r[44] = !1 : (o = i.item, t.sequence([function(n) {
                                                return t.islc(t.db.table(2).fetch([
                                                    [
                                                        [o.queueName]
                                                    ], "queueNameTaskId"
                                                ]), 0, t.i64.to_float(t.i64.cast([0, 1]))).next().then(function(n, o) {
                                                    var a = n.done,
                                                        i = n.value;
                                                    return a ? r[58] = !1 : (o = i.item, r[58] = t.i64.eq(o.taskId, e[0]))
                                                })
                                            }, function(e) {
                                                return r[44] = r[58]
                                            }]))
                                        })
                                    }, function(e) {
                                        return t.i64.eq(i.authorityLevel, t.i64.cast([0, 20])) && [t.i64.cast([0, 2]), t.i64.cast([0, 5]), t.i64.cast([0, 205]), t.i64.cast([0, 206]), t.i64.cast([0, 26])].some(function(e) {
                                            return t.i64.eq(r[50], e)
                                        }) && r[44] ? t.sequence([function(e) {
                                            return r[61] = r[23] == null ? t.i64.cast([0, 1]) : r[23], t.db.table(9).fetch([
                                                [
                                                    [r[30]]
                                                ]
                                            ]).next().then(function(e, n) {
                                                var o = e.done,
                                                    a = e.value;
                                                return o ? r[58] = t.i64.cast([0, 1]) : (n = a.item, r[79] = n.syncGroup, t.i64.neq(r[79], void 0) ? r[78] = r[79] : r[78] = t.i64.cast([0, 1]), r[58] = r[78])
                                            })
                                        }, function(e) {
                                            return r[60] = new t.Map, r[60].set("thread_id", r[30]), r[60].set("otid", r[12]), r[60].set("source", r[11] == null ? t.i64.cast([0, 0]) : r[11]), r[60].set("send_type", t.i64.cast([0, 1])), r[60].set("sync_group", r[58]), r[60].set("mark_thread_read", r[25]), t.i64.eq(r[61], t.i64.cast([0, 1])) ? t.resolve(r[60].set("text", r[34])) : t.i64.eq(r[61], t.i64.cast([0, 2])) ? (t.i64.neq(r[32], void 0) && (r[60].set("sticker_id", r[32]), r[60].set("send_type", r[61])), r[33] !== void 0 ? t.sequence([function(e) {
                                                return t.nativeOperation(n("LSDeserializeFromJsonIntoDictionaryV2.nop"), r[33]).then(function(e) {
                                                    var t;
                                                    return t = e, r[78] = t[0], t
                                                })
                                            }, function(e) {
                                                return r[79] = new t.Map, r[80] = r[78].keys(), r[81] = t.i64.of_int32(r[80].length), t.i64.gt(r[81], t.i64.cast([0, 0])) ? t.loopAsync(r[81], function(e) {
                                                    return r[85] = e, t.sequence([function(e) {
                                                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[80], r[85]).then(function(e) {
                                                            var t;
                                                            return t = e, r[86] = t[0], r[87] = t[1], t
                                                        })
                                                    }, function(e) {
                                                        return r[88] = r[78].get(r[86]), r[79].set(r[86], r[88])
                                                    }])
                                                }) : t.resolve()
                                            }, function(e) {
                                                return r[82] = r[79].get("xma_music_sticker_message_metadata"), r[82] ? r[83] = !1 : r[83] = !0, r[83] ? t.resolve(r[84] = void 0) : t.sequence([function(e) {
                                                    return r[85] = new t.Map, r[86] = r[82].keys(), r[87] = t.i64.of_int32(r[86].length), t.i64.gt(r[87], t.i64.cast([0, 0])) ? t.loopAsync(r[87], function(e) {
                                                        return r[88] = e, t.sequence([function(e) {
                                                            return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[86], r[88]).then(function(e) {
                                                                var t;
                                                                return t = e, r[89] = t[0], r[90] = t[1], t
                                                            })
                                                        }, function(e) {
                                                            return r[91] = r[82].get(r[89]), r[85].set(r[89], r[91])
                                                        }])
                                                    }) : t.resolve()
                                                }, function(e) {
                                                    return r[84] = r[85]
                                                }])
                                            }, function(e) {
                                                return r[84] !== void 0 ? r[60].set("send_type", r[61]) : 0
                                            }]) : t.resolve()) : t.i64.eq(r[61], t.i64.cast([0, 7])) ? t.sequence([function(e) {
                                                return t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]).next().then(function(e, t) {
                                                    var n, o, a = e.done,
                                                        i = e.value;
                                                    return a ? (n = [void 0, void 0], r[78] = n[0], r[79] = n[1], n) : (t = i.item, o = [t.filename, t.attributionAppId], r[78] = o[0], r[79] = o[1])
                                                })
                                            }, function(e) {
                                                return r[78] !== void 0 && t.i64.neq(r[79], void 0) ? (r[60].set("url", r[78]), r[60].set("attribution_app_id", r[79]), r[60].set("send_type", r[61]), r[33] !== void 0 ? r[60].set("metadata_dataclass", r[33]) : 0) : 0
                                            }]) : t.i64.eq(r[61], t.i64.cast([0, 3])) ? t.sequence([function(e) {
                                                return r[60].set("text", r[34]), r[78] = t.createArray(), r[79] = t.createArray(), t.forEach(t.sortBy(t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]), [
                                                    ["attachmentIndex", "ASC"]
                                                ]), function(e) {
                                                    var n = e.item;
                                                    return r[80] = n.offlineAttachmentId, r[81] = (r[78].push(t.i64.from_string(n.attachmentFbid)), r[78]), r[80] !== void 0 ? r[81] = (r[79].push(r[80]), r[79]) : 0
                                                })
                                            }, function(e) {
                                                return r[60].set("attachment_fbids", r[78]), t.i64.eq(r[61], t.i64.cast([0, 9])) && r[60].set("offline_attachment_ids", r[79]), r[60].set("send_type", r[61])
                                            }]) : t.i64.eq(r[61], t.i64.cast([0, 9])) ? t.sequence([function(e) {
                                                return r[60].set("text", r[34]), r[78] = t.createArray(), r[79] = t.createArray(), t.forEach(t.sortBy(t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]), [
                                                    ["attachmentIndex", "ASC"]
                                                ]), function(e) {
                                                    var n = e.item;
                                                    return r[80] = n.offlineAttachmentId, r[81] = (r[78].push(t.i64.from_string(n.attachmentFbid)), r[78]), r[80] !== void 0 ? r[81] = (r[79].push(r[80]), r[79]) : 0
                                                })
                                            }, function(e) {
                                                return r[60].set("attachment_fbids", r[78]), t.i64.eq(r[61], t.i64.cast([0, 9])) && r[60].set("offline_attachment_ids", r[79]), r[60].set("send_type", r[61])
                                            }]) : t.i64.eq(r[61], t.i64.cast([0, 4])) ? t.sequence([function(e) {
                                                return t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]).next().then(function(e, t) {
                                                    var n = e.done,
                                                        o = e.value;
                                                    return n ? r[78] = void 0 : (t = o.item, r[78] = t.attachmentFbid)
                                                })
                                            }, function(e) {
                                                return t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]).next().then(function(e, t) {
                                                    var n = e.done,
                                                        o = e.value;
                                                    return n ? r[80] = void 0 : (t = o.item, r[80] = t.actionUrl)
                                                })
                                            }, function(e) {
                                                return r[78] !== void 0 ? (r[60].set("text", r[34]), r[80] !== void 0 && r[60].set("url", r[80]), r[60].set("forwarded_share_id", r[78]), r[60].set("send_type", r[61])) : 0
                                            }]) : t.i64.eq(r[61], t.i64.cast([0, 5])) ? t.resolve(r[13] !== void 0 ? (r[60].set("forwarded_msg_id", r[13]), r[60].set("send_type", r[61]), t.i64.neq(r[36], void 0) && r[60].set("forward_score", r[36]), r[60].set("strip_forwarded_msg_caption", !1)) : 0) : t.i64.eq(r[61], t.i64.cast([0, 6])) ? t.sequence([function(e) {
                                                return t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]).next().then(function(e, t) {
                                                    var n, o, a = e.done,
                                                        i = e.value;
                                                    return a ? (n = [void 0, void 0], r[78] = n[0], r[79] = n[1], n) : (t = i.item, o = [t.filename, t.attributionAppId], r[78] = o[0], r[79] = o[1])
                                                })
                                            }, function(e) {
                                                return r[78] !== void 0 ? (r[60].set("url", r[78]), r[60].set("text", r[34]), r[60].set("send_type", r[61])) : 0
                                            }]) : t.i64.eq(r[61], t.i64.cast([0, 11])) ? t.sequence([function(e) {
                                                return t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]).next().then(function(e, t) {
                                                    var n, o, a = e.done,
                                                        i = e.value;
                                                    return a ? (n = [void 0, void 0], r[78] = n[0], r[79] = n[1], n) : (t = i.item, o = [t.actionUrl, t.attributionAppId], r[78] = o[0], r[79] = o[1])
                                                })
                                            }, function(e) {
                                                return r[78] !== void 0 ? (r[60].set("url", r[78]), r[60].set("text", r[34]), r[60].set("send_type", r[61])) : 0
                                            }]) : t.resolve(t.i64.eq(r[61], t.i64.cast([0, 12])) ? r[60].set("send_type", r[61]) : 0)
                                        }, function(e) {
                                            return r[73] = r[24] == null ? void 0 : r[24], r[72] = r[8] === "" ? void 0 : r[8], r[72] !== void 0 && t.i64.neq(r[14], void 0) && (r[78] = new t.Map, r[78].set("reply_source_id", r[72]), r[78].set("reply_source_type", r[14]), r[78].set("reply_type", r[42] == null ? t.i64.cast([0, 0]) : r[42]), r[78].set("reply_source_attachment_id", void 0), r[60].set("reply_metadata", r[78])), r[73] !== void 0 && r[15] !== void 0 && (r[78] = new t.Map, r[78].set("subthread_parent_message_id", r[73]), r[78].set("is_exclusive_to_subthread", r[15]), r[60].set("subthread_data", r[78])), r[74] = r[31] === "" ? void 0 : r[31], r[74] !== void 0 && (r[78] = r[37] === "" ? void 0 : r[37], r[78] !== void 0 && (r[79] = r[38] === "" ? void 0 : r[38], r[79] !== void 0 && (r[80] = new t.Map, r[80].set("mention_ids", r[74]), r[80].set("mention_offsets", r[78]), r[80].set("mention_lengths", r[79]), r[80].set("mention_types", r[39] === "" ? void 0 : r[39]), r[60].set("mention_data", r[80])))), r[40] !== void 0 && r[60].set("is_forwarded", r[40]), r[75] = r[9] === "" ? void 0 : r[9], r[75] !== void 0 && r[60].set("platform_ref", r[75]), r[76] = r[10] === "" ? void 0 : r[10], r[76] !== void 0 && r[60].set("platform_token", r[76]), [t.i64.cast([0, 1]), t.i64.cast([0, 2])].some(function(e) {
                                                return t.i64.eq(r[61], e)
                                            }) && t.i64.neq(r[41], void 0) && r[60].set("hot_emoji_size", r[41]), t.i64.neq(r[16], void 0) && r[60].set("initiating_source", r[16]), r[17] !== void 0 && r[60].set("skip_url_preview_gen", r[17]), t.i64.neq(r[18], void 0) && r[60].set("rich_text_format_type", r[18]), t.resolve()
                                        }, function(e) {
                                            return r[19] !== void 0 && r[60].set("text_has_links", r[19]), r[20] !== void 0 && r[60].set("dataclass_params", r[20]), r[21] !== void 0 && r[60].set("multitab_env", r[21]), r[22] !== void 0 && r[60].set("metadata_dataclass", r[22]), t.filter(t.db.table(14).fetch([
                                                [
                                                    [r[49], r[43]]
                                                ]
                                            ]), function(e) {
                                                return t.i64.eq(e.threadKey, r[49]) && t.i64.eq(t.i64.cast([0, 0]), r[52]) && t.i64.eq(e.contactId, r[43])
                                            }).next().then(function(e, n) {
                                                var o = e.done,
                                                    a = e.value;
                                                return o ? r[62] = !1 : (n = a.item, t.i64.eq(r[50], t.i64.cast([0, 152])) ? (r[79] = n.threadRoles, t.i64.lt(t.i64.cast([0, 7]), t.i64.cast([0, 0])) || t.i64.gt(t.i64.cast([0, 7]), t.i64.cast([0, 11])) ? r[80] = !1 : r[80] = !t.i64.eq(t.i64.and_(t.i64.lsl_(t.i64.cast([0, 1]), t.i64.to_int32(t.i64.cast([0, 7]))), r[79]), t.i64.cast([0, 0])), r[81] = r[53], r[82] = r[54], r[83] = r[55], r[84] = r[56], r[85] = r[57], r[87] = t.i64.div(t.i64.cast([0, 223]), t.i64.cast([0, 64])), r[88] = t.i64.lsl_(t.i64.cast([0, 1]), t.i64.to_int32(t.i64.sub(t.i64.cast([0, 223]), t.i64.mul(r[87], t.i64.cast([0, 64]))))), t.i64.lt(t.i64.cast([0, 223]), t.i64.cast([0, 0])) || t.i64.gt(t.i64.cast([0, 223]), t.i64.cast([0, 304])) ? r[86] = !1 : (t.i64.eq(r[87], t.i64.cast([0, 0])) ? r[89] = !t.i64.eq(t.i64.and_(r[88], r[81]), t.i64.cast([0, 0])) : (t.i64.eq(r[87], t.i64.cast([0, 1])) ? r[90] = !t.i64.eq(t.i64.and_(r[88], r[82]), t.i64.cast([0, 0])) : (t.i64.eq(r[87], t.i64.cast([0, 2])) ? r[91] = !t.i64.eq(t.i64.and_(r[88], r[83]), t.i64.cast([0, 0])) : (t.i64.eq(r[87], t.i64.cast([0, 3])) ? r[92] = !t.i64.eq(t.i64.and_(r[88], r[84]), t.i64.cast([0, 0])) : (t.i64.eq(r[87], t.i64.cast([0, 4])) ? r[93] = !t.i64.eq(t.i64.and_(r[88], r[85]), t.i64.cast([0, 0])) : r[93] = !1, r[92] = r[93]), r[91] = r[92]), r[90] = r[91]), r[89] = r[90]), r[86] = r[89]), r[80] !== r[86] && ((function(e) {
                                                    t.logger(e).mustfix(e)
                                                })("LS::assert is failed. Thread role and thread capability don't agree for Broadcast Channels message-as-page functionality; aborting"), t.throw("LS::assert is failed. Thread role and thread capability don't agree for Broadcast Channels message-as-page functionality; aborting")), r[78] = r[80]) : r[78] = !1, r[62] = r[78])
                                            })
                                        }, function(e) {
                                            return r[62] && r[60].set("perform_action_as_page", !0), r[64] = t.createArray(), t.forEach(t.db.table(14).fetch([
                                                [
                                                    [r[30]]
                                                ]
                                            ]), function(e) {
                                                var t = e.item;
                                                return r[78] = (r[64].push(t.contactId), r[64])
                                            })
                                        }, function(e) {
                                            return r[65] = new t.Map, r[65].set("participants", r[64]), r[65].set("send_payload", r[60]), r[51] !== void 0 && r[65].set("thread_name", r[51]), t.db.table(312).fetch([
                                                [
                                                    [r[30]]
                                                ]
                                            ]).next().then(function(e, t) {
                                                var n = e.done,
                                                    o = e.value;
                                                return n ? r[66] = void 0 : (t = o.item, r[66] = t.metadata)
                                            })
                                        }, function(e) {
                                            return r[65].set("thread_metadata", r[66]), r[77] = r[11] == null ? t.i64.cast([0, 0]) : r[11], t.i64.eq(r[77], t.i64.cast([0, 393217])) ? r[68] = "broadcast_flow" : (t.i64.eq(r[77], t.i64.cast([0, 458752])) ? r[78] = "inbox_new_message" : r[78] = void 0, r[68] = r[78]), r[65].set("group_thread_creation_entry_point", r[68]), t.forEach(t.db.table(9).fetch([
                                                [
                                                    [r[49]]
                                                ]
                                            ]), function(e) {
                                                var t = e.update,
                                                    n = e.item;
                                                return t({
                                                    otidOfFirstMessage: a.offlineThreadingId
                                                })
                                            })
                                        }, function(e) {
                                            var n, o, a, i, l, s, u, c, d;
                                            return r[66] === void 0 ? (t.i64.eq(r[50], t.i64.cast([0, 5])) || t.i64.eq(r[50], t.i64.cast([0, 26])) ? ((function(e) {
                                                t.logger(e).mustfix(e)
                                            })("For Marketplace & community chat subthreads, thread metadata cannot be null"), n = [void 0, void 0, void 0], r[78] = n[0], r[79] = n[1], r[80] = n[2]) : (r[81] = t.toJSON(r[65]), o = [r[81], t.i64.cast([0, 130]), void 0], r[78] = o[0], r[79] = o[1], r[80] = o[2]), a = [r[78], r[79], r[80]], r[69] = a[0], r[70] = a[1], r[71] = a[2]) : (t.i64.eq(r[50], t.i64.cast([0, 5])) ? (r[81] = t.toJSON(r[65]), i = [r[81], t.i64.cast([0, 645]), void 0], r[78] = i[0], r[79] = i[1], r[80] = i[2]) : (t.i64.eq(r[50], t.i64.cast([0, 2])) ? (r[84] = t.toJSON(r[65]), l = [r[84], t.i64.cast([0, 787]), void 0], r[81] = l[0], r[82] = l[1], r[83] = l[2]) : (r[84] = t.toJSON(r[65]), s = [r[84], t.i64.cast([0, 645]), void 0], r[81] = s[0], r[82] = s[1], r[83] = s[2]), u = [r[81], r[82], r[83]], r[78] = u[0], r[79] = u[1], r[80] = u[2]), c = [r[78], r[79], r[80]], r[69] = c[0], r[70] = c[1], r[71] = c[2]), d = [r[69], r[70], r[71]], r[46] = d[0], r[47] = d[1], r[48] = d[2]
                                        }]) : t.sequence([function(e) {
                                            return r[61] = r[23] == null ? t.i64.cast([0, 1]) : r[23], t.db.table(9).fetch([
                                                [
                                                    [r[30]]
                                                ]
                                            ]).next().then(function(e, n) {
                                                var o = e.done,
                                                    a = e.value;
                                                return o ? r[58] = t.i64.cast([0, 1]) : (n = a.item, r[71] = n.syncGroup, t.i64.neq(r[71], void 0) ? r[70] = r[71] : r[70] = t.i64.cast([0, 1]), r[58] = r[70])
                                            })
                                        }, function(e) {
                                            return r[60] = new t.Map, r[60].set("thread_id", r[30]), r[60].set("otid", r[12]), r[60].set("source", r[11] == null ? t.i64.cast([0, 0]) : r[11]), r[60].set("send_type", t.i64.cast([0, 1])), r[60].set("sync_group", r[58]), r[60].set("mark_thread_read", r[25]), t.i64.eq(r[61], t.i64.cast([0, 1])) ? t.resolve(r[60].set("text", r[34])) : t.i64.eq(r[61], t.i64.cast([0, 2])) ? (t.i64.neq(r[32], void 0) && (r[60].set("sticker_id", r[32]), r[60].set("send_type", r[61])), r[33] !== void 0 ? t.sequence([function(e) {
                                                return t.nativeOperation(n("LSDeserializeFromJsonIntoDictionaryV2.nop"), r[33]).then(function(e) {
                                                    var t;
                                                    return t = e, r[70] = t[0], t
                                                })
                                            }, function(e) {
                                                return r[71] = new t.Map, r[72] = r[70].keys(), r[73] = t.i64.of_int32(r[72].length), t.i64.gt(r[73], t.i64.cast([0, 0])) ? t.loopAsync(r[73], function(e) {
                                                    return r[77] = e, t.sequence([function(e) {
                                                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[72], r[77]).then(function(e) {
                                                            var t;
                                                            return t = e, r[78] = t[0], r[79] = t[1], t
                                                        })
                                                    }, function(e) {
                                                        return r[80] = r[70].get(r[78]), r[71].set(r[78], r[80])
                                                    }])
                                                }) : t.resolve()
                                            }, function(e) {
                                                return r[74] = r[71].get("xma_music_sticker_message_metadata"), r[74] ? r[75] = !1 : r[75] = !0, r[75] ? t.resolve(r[76] = void 0) : t.sequence([function(e) {
                                                    return r[77] = new t.Map, r[78] = r[74].keys(), r[79] = t.i64.of_int32(r[78].length), t.i64.gt(r[79], t.i64.cast([0, 0])) ? t.loopAsync(r[79], function(e) {
                                                        return r[80] = e, t.sequence([function(e) {
                                                            return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[78], r[80]).then(function(e) {
                                                                var t;
                                                                return t = e, r[81] = t[0], r[82] = t[1], t
                                                            })
                                                        }, function(e) {
                                                            return r[83] = r[74].get(r[81]), r[77].set(r[81], r[83])
                                                        }])
                                                    }) : t.resolve()
                                                }, function(e) {
                                                    return r[76] = r[77]
                                                }])
                                            }, function(e) {
                                                return r[76] !== void 0 ? r[60].set("send_type", r[61]) : 0
                                            }]) : t.resolve()) : t.i64.eq(r[61], t.i64.cast([0, 7])) ? t.sequence([function(e) {
                                                return t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]).next().then(function(e, t) {
                                                    var n, o, a = e.done,
                                                        i = e.value;
                                                    return a ? (n = [void 0, void 0], r[70] = n[0], r[71] = n[1], n) : (t = i.item, o = [t.filename, t.attributionAppId], r[70] = o[0], r[71] = o[1])
                                                })
                                            }, function(e) {
                                                return r[70] !== void 0 && t.i64.neq(r[71], void 0) ? (r[60].set("url", r[70]), r[60].set("attribution_app_id", r[71]), r[60].set("send_type", r[61]), r[33] !== void 0 ? r[60].set("metadata_dataclass", r[33]) : 0) : 0
                                            }]) : t.i64.eq(r[61], t.i64.cast([0, 3])) ? t.sequence([function(e) {
                                                return r[60].set("text", r[34]), r[70] = t.createArray(), r[71] = t.createArray(), t.forEach(t.sortBy(t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]), [
                                                    ["attachmentIndex", "ASC"]
                                                ]), function(e) {
                                                    var n = e.item;
                                                    return r[72] = n.offlineAttachmentId, r[73] = (r[70].push(t.i64.from_string(n.attachmentFbid)), r[70]), r[72] !== void 0 ? r[73] = (r[71].push(r[72]), r[71]) : 0
                                                })
                                            }, function(e) {
                                                return r[60].set("attachment_fbids", r[70]), t.i64.eq(r[61], t.i64.cast([0, 9])) && r[60].set("offline_attachment_ids", r[71]), r[60].set("send_type", r[61])
                                            }]) : t.i64.eq(r[61], t.i64.cast([0, 9])) ? t.sequence([function(e) {
                                                return r[60].set("text", r[34]), r[70] = t.createArray(), r[71] = t.createArray(), t.forEach(t.sortBy(t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]), [
                                                    ["attachmentIndex", "ASC"]
                                                ]), function(e) {
                                                    var n = e.item;
                                                    return r[72] = n.offlineAttachmentId, r[73] = (r[70].push(t.i64.from_string(n.attachmentFbid)), r[70]), r[72] !== void 0 ? r[73] = (r[71].push(r[72]), r[71]) : 0
                                                })
                                            }, function(e) {
                                                return r[60].set("attachment_fbids", r[70]), t.i64.eq(r[61], t.i64.cast([0, 9])) && r[60].set("offline_attachment_ids", r[71]), r[60].set("send_type", r[61])
                                            }]) : t.i64.eq(r[61], t.i64.cast([0, 4])) ? t.sequence([function(e) {
                                                return t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]).next().then(function(e, t) {
                                                    var n = e.done,
                                                        o = e.value;
                                                    return n ? r[70] = void 0 : (t = o.item, r[70] = t.attachmentFbid)
                                                })
                                            }, function(e) {
                                                return t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]).next().then(function(e, t) {
                                                    var n = e.done,
                                                        o = e.value;
                                                    return n ? r[72] = void 0 : (t = o.item, r[72] = t.actionUrl)
                                                })
                                            }, function(e) {
                                                return r[70] !== void 0 ? (r[60].set("text", r[34]), r[72] !== void 0 && r[60].set("url", r[72]), r[60].set("forwarded_share_id", r[70]), r[60].set("send_type", r[61])) : 0
                                            }]) : t.i64.eq(r[61], t.i64.cast([0, 5])) ? t.resolve(r[13] !== void 0 ? (r[60].set("forwarded_msg_id", r[13]), r[60].set("send_type", r[61]), t.i64.neq(r[36], void 0) && r[60].set("forward_score", r[36]), r[60].set("strip_forwarded_msg_caption", !1)) : 0) : t.i64.eq(r[61], t.i64.cast([0, 6])) ? t.sequence([function(e) {
                                                return t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]).next().then(function(e, t) {
                                                    var n, o, a = e.done,
                                                        i = e.value;
                                                    return a ? (n = [void 0, void 0], r[70] = n[0], r[71] = n[1], n) : (t = i.item, o = [t.filename, t.attributionAppId], r[70] = o[0], r[71] = o[1])
                                                })
                                            }, function(e) {
                                                return r[70] !== void 0 ? (r[60].set("url", r[70]), r[60].set("text", r[34]), r[60].set("send_type", r[61])) : 0
                                            }]) : t.i64.eq(r[61], t.i64.cast([0, 11])) ? t.sequence([function(e) {
                                                return t.db.table(16).fetch([
                                                    [
                                                        [r[30], r[35]]
                                                    ]
                                                ]).next().then(function(e, t) {
                                                    var n, o, a = e.done,
                                                        i = e.value;
                                                    return a ? (n = [void 0, void 0], r[70] = n[0], r[71] = n[1], n) : (t = i.item, o = [t.actionUrl, t.attributionAppId], r[70] = o[0], r[71] = o[1])
                                                })
                                            }, function(e) {
                                                return r[70] !== void 0 ? (r[60].set("url", r[70]), r[60].set("text", r[34]), r[60].set("send_type", r[61])) : 0
                                            }]) : t.resolve(t.i64.eq(r[61], t.i64.cast([0, 12])) ? r[60].set("send_type", r[61]) : 0)
                                        }, function(e) {
                                            return r[66] = r[24] == null ? void 0 : r[24], r[65] = r[8] === "" ? void 0 : r[8], r[65] !== void 0 && t.i64.neq(r[14], void 0) && (r[70] = new t.Map, r[70].set("reply_source_id", r[65]), r[70].set("reply_source_type", r[14]), r[70].set("reply_type", r[42] == null ? t.i64.cast([0, 0]) : r[42]), r[70].set("reply_source_attachment_id", void 0), r[60].set("reply_metadata", r[70])), r[66] !== void 0 && r[15] !== void 0 && (r[70] = new t.Map, r[70].set("subthread_parent_message_id", r[66]), r[70].set("is_exclusive_to_subthread", r[15]), r[60].set("subthread_data", r[70])), r[67] = r[31] === "" ? void 0 : r[31], r[67] !== void 0 && (r[70] = r[37] === "" ? void 0 : r[37], r[70] !== void 0 && (r[71] = r[38] === "" ? void 0 : r[38], r[71] !== void 0 && (r[72] = new t.Map, r[72].set("mention_ids", r[67]), r[72].set("mention_offsets", r[70]), r[72].set("mention_lengths", r[71]), r[72].set("mention_types", r[39] === "" ? void 0 : r[39]), r[60].set("mention_data", r[72])))), r[40] !== void 0 && r[60].set("is_forwarded", r[40]), r[68] = r[9] === "" ? void 0 : r[9], r[68] !== void 0 && r[60].set("platform_ref", r[68]), r[69] = r[10] === "" ? void 0 : r[10], r[69] !== void 0 && r[60].set("platform_token", r[69]), [t.i64.cast([0, 1]), t.i64.cast([0, 2])].some(function(e) {
                                                return t.i64.eq(r[61], e)
                                            }) && t.i64.neq(r[41], void 0) && r[60].set("hot_emoji_size", r[41]), t.i64.neq(r[16], void 0) && r[60].set("initiating_source", r[16]), r[17] !== void 0 && r[60].set("skip_url_preview_gen", r[17]), t.i64.neq(r[18], void 0) && r[60].set("rich_text_format_type", r[18]), t.resolve()
                                        }, function(e) {
                                            return r[19] !== void 0 && r[60].set("text_has_links", r[19]), r[20] !== void 0 && r[60].set("dataclass_params", r[20]), r[21] !== void 0 && r[60].set("multitab_env", r[21]), r[22] !== void 0 && r[60].set("metadata_dataclass", r[22]), t.filter(t.db.table(14).fetch([
                                                [
                                                    [r[49], r[43]]
                                                ]
                                            ]), function(e) {
                                                return t.i64.eq(e.threadKey, r[49]) && t.i64.eq(t.i64.cast([0, 0]), r[52]) && t.i64.eq(e.contactId, r[43])
                                            }).next().then(function(e, n) {
                                                var o = e.done,
                                                    a = e.value;
                                                return o ? r[62] = !1 : (n = a.item, t.i64.eq(r[50], t.i64.cast([0, 152])) ? (r[71] = n.threadRoles, t.i64.lt(t.i64.cast([0, 7]), t.i64.cast([0, 0])) || t.i64.gt(t.i64.cast([0, 7]), t.i64.cast([0, 11])) ? r[72] = !1 : r[72] = !t.i64.eq(t.i64.and_(t.i64.lsl_(t.i64.cast([0, 1]), t.i64.to_int32(t.i64.cast([0, 7]))), r[71]), t.i64.cast([0, 0])), r[73] = r[53], r[74] = r[54], r[75] = r[55], r[76] = r[56], r[77] = r[57], r[79] = t.i64.div(t.i64.cast([0, 223]), t.i64.cast([0, 64])), r[80] = t.i64.lsl_(t.i64.cast([0, 1]), t.i64.to_int32(t.i64.sub(t.i64.cast([0, 223]), t.i64.mul(r[79], t.i64.cast([0, 64]))))), t.i64.lt(t.i64.cast([0, 223]), t.i64.cast([0, 0])) || t.i64.gt(t.i64.cast([0, 223]), t.i64.cast([0, 304])) ? r[78] = !1 : (t.i64.eq(r[79], t.i64.cast([0, 0])) ? r[81] = !t.i64.eq(t.i64.and_(r[80], r[73]), t.i64.cast([0, 0])) : (t.i64.eq(r[79], t.i64.cast([0, 1])) ? r[82] = !t.i64.eq(t.i64.and_(r[80], r[74]), t.i64.cast([0, 0])) : (t.i64.eq(r[79], t.i64.cast([0, 2])) ? r[83] = !t.i64.eq(t.i64.and_(r[80], r[75]), t.i64.cast([0, 0])) : (t.i64.eq(r[79], t.i64.cast([0, 3])) ? r[84] = !t.i64.eq(t.i64.and_(r[80], r[76]), t.i64.cast([0, 0])) : (t.i64.eq(r[79], t.i64.cast([0, 4])) ? r[85] = !t.i64.eq(t.i64.and_(r[80], r[77]), t.i64.cast([0, 0])) : r[85] = !1, r[84] = r[85]), r[83] = r[84]), r[82] = r[83]), r[81] = r[82]), r[78] = r[81]), r[72] !== r[78] && ((function(e) {
                                                    t.logger(e).mustfix(e)
                                                })("LS::assert is failed. Thread role and thread capability don't agree for Broadcast Channels message-as-page functionality; aborting"), t.throw("LS::assert is failed. Thread role and thread capability don't agree for Broadcast Channels message-as-page functionality; aborting")), r[70] = r[72]) : r[70] = !1, r[62] = r[70])
                                            })
                                        }, function(e) {
                                            var n;
                                            return r[62] && r[60].set("perform_action_as_page", !0), r[64] = t.toJSON(r[60]), n = [r[64], t.i64.cast([0, 46]), void 0], r[46] = n[0], r[47] = n[1], r[48] = n[2]
                                        }])
                                    }, function(e) {
                                        var t;
                                        return t = [r[46], r[47], r[48]], r[26] = t[0], r[27] = t[1], r[28] = t[2], t
                                    }]))
                                })
                            }, function(e) {
                                var t;
                                return t = [r[26], r[27], r[28]], r[4] = t[0], r[5] = t[1], r[6] = t[2], t
                            }]))
                        })
                    }, function(e) {
                        var t;
                        return t = [r[4], r[5], r[6]], r[0] = t[0], r[1] = t[1], r[2] = t[2], t
                    }]))
                })
            }, function(e) {
                var t;
                return t = [r[0], r[1]], o[0] = t[0], o[1] = t[1], t
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSMailboxTaskSerializerSendMessageV2StoredProcedure", e.__tables__ = ["messages_optimistic_context", "messages", "threads", "pending_tasks", "attachments", "participants", "threads_optimistic_metadata"], a.exports = e
}), null)
__d("LSPlatformTaskSystemTransport", ["CurrentMessengerUser", "FBLogger", "I64", "JSResourceForInteraction", "JSScheduler", "LSDatabaseProviderType", "LSHandleTaskSendFailureForQueue2", "LSHandleTaskSendSuccessForQueue2", "LSHandleTaskSuccessOpsDownloadFailureForQueue", "LSIntEnum", "LSJson", "LSMailboxInitialSyncCursor", "LSPlatformRealtimeTransport", "LSPlatformRequestId", "LSPlatformRequestScheduler", "LSPlatformServerResponseHandler", "LSPlatformTaskSyncGroupId", "LSShape", "LSVec", "MWPBeginHandlingPendingTasksForQueue", "MWPBumpEntityKey", "MWPlatformTaskUtils", "Promise", "ReQL", "asyncToGeneratorRuntime", "cr:4031", "cr:6668", "gkx", "promiseDone", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d = 500,
        m = r("JSResourceForInteraction")("publishLSPlatformDeidentifiedPayload").__setRef("LSPlatformTaskSystemTransport"),
        p = new Set([632, 765, 60011, 1006, 1018].map(function(e) {
            return e.toString()
        })),
        _ = (function() {
            function t(e, t, a, i) {
                var l = this;
                this.key = "ls", this.$8 = !1, this.$19 = (function() {
                    var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
                        var n = yield r("MWPBeginHandlingPendingTasksForQueue")(l.$1, {
                            ignoreSoftDelay: t,
                            queueName: e
                        });
                        for (var a of n) yield l.$18(o("LSShape").toRecord(a))
                    });
                    return function(t, n) {
                        return e.apply(this, arguments)
                    }
                })(), this.$1 = e, this.$2 = t, this.$3 = a, this.$4 = i, this.$8 = o("LSDatabaseProviderType").isProviderPersisted(e), this.$5 = new(r("LSPlatformRequestScheduler")), this.$6 = new(r("LSPlatformServerResponseHandler"))(a), this.$7 = this.$9(), this.$10()
            }
            var a = t.prototype;
            return a.$11 = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
                    var n = e.filter(function(e) {
                        return e.label != null && p.has(e.label)
                    });
                    if (n.length < e.length) {
                        n.length > 0 && r("FBLogger")("maw_ohai").mustfix("Deidentifed tasks label %s sent together with normal tasks", n[0].label);
                        var o = yield this.$2.publish(t);
                        return o
                    }
                    var a = n[0],
                        i = yield m.load(), l = yield i(babelHelpers.extends({}, t, {
                            taskLabel: a.label
                        }));
                    return l
                });

                function t(t, n) {
                    return e.apply(this, arguments)
                }
                return t
            })(), a.$12 = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                    yield this.$1.runInTransaction(function(t) {
                        return r("LSHandleTaskSendFailureForQueue2")(t, e)
                    }, "readwrite", void 0, void 0, i.id + ":151")
                });

                function t(t) {
                    return e.apply(this, arguments)
                }
                return t
            })(), a.$13 = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                    yield this.$1.runInTransaction(function(t) {
                        return r("LSHandleTaskSendSuccessForQueue2")(t, e)
                    }, "readwrite", "background", void 0, i.id + ":160")
                });

                function t(t) {
                    return e.apply(this, arguments)
                }
                return t
            })(), a.$14 = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                    yield this.$1.runInTransaction(function(t) {
                        return r("LSHandleTaskSuccessOpsDownloadFailureForQueue")(t, e)
                    }, "readwrite", void 0, void 0, i.id + ":168")
                });

                function t(t) {
                    return e.apply(this, arguments)
                }
                return t
            })(), a.$15 = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                    var t = r("LSVec").toArray(e.tasks).slice(0).map(function(e) {
                            return o("LSShape").toRecord(e)
                        }),
                        n = t[0];
                    if (n != null) {
                        var a = yield o("ReQL").firstAsync(o("ReQL").fromTableAscending(this.$1.tables.pending_tasks).getKeyRange(n.task_id));
                        return a == null ? void 0 : a.dataTraceId
                    }
                });

                function t(t) {
                    return e.apply(this, arguments)
                }
                return t
            })(), a.$16 = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a) {
                    var i = this;
                    if (t.network_payload != null) {
                        var l = o("LSShape").toRecord(t.network_payload);
                        (c || (c = r("JSScheduler"))).scheduleLoggingPriCallback(function() {
                            return l && (n("cr:6668") == null ? void 0 : n("cr:6668").recordTaskSending(l.tasks))
                        });
                        var s = this.$4;
                        try {
                            yield(u || (u = n("Promise"))).all(r("LSVec").toArray(l.tasks).map(function(e) {
                                return o("LSShape").toRecord(e)
                            }).map(function(n) {
                                var l = r("LSPlatformRequestId").generate();
                                return i.$11([n], {
                                    databaseType: r("LSPlatformTaskSyncGroupId"),
                                    payload: o("LSJson").stringify(o("LSShape").ofRecord({
                                        label: n.label,
                                        payload: n.payload,
                                        version: s
                                    })),
                                    queueName: t.queue_name,
                                    requestId: l,
                                    syncChannel: o("LSMailboxInitialSyncCursor").taskChannel,
                                    type_: (e || (e = o("I64"))).of_int32(a)
                                })
                            }))
                        } catch (e) {}
                    }
                });

                function a(e, n) {
                    return t.apply(this, arguments)
                }
                return a
            })(), a.$17 = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a) {
                    if (t.network_payload != null) {
                        var i = o("LSShape").toRecord(t.network_payload),
                            l = r("LSVec").toArray(i.tasks).map(function(e) {
                                return o("LSShape").toRecord(e)
                            }),
                            u = yield this.$15(i);
                        (c || (c = r("JSScheduler"))).scheduleLoggingPriCallback(function() {
                            return i && (n("cr:6668") == null ? void 0 : n("cr:6668").recordTaskSending(i.tasks))
                        });
                        var d = r("LSPlatformRequestId").generate(),
                            m, p = r("qex")._("2071");
                        if (p != null && p !== "default") {
                            var _ = p + "." + (s || (s = o("LSIntEnum"))).toNumber(o("LSMailboxInitialSyncCursor").taskChannel) + "." + a.toString();
                            o("MWPBumpEntityKey").bumpEntityKeyWithAppId("messenger.lightspeed", _)
                        }
                        try {
                            m = yield this.$11(l, {
                                databaseType: r("LSPlatformTaskSyncGroupId"),
                                payload: o("LSJson").stringify(o("LSShape").ofRecord(babelHelpers.extends({}, i, {
                                    version_id: this.$4
                                }, u == null ? {} : {
                                    data_trace_id: u
                                }))),
                                queueName: t.queue_name,
                                requestId: d,
                                syncChannel: o("LSMailboxInitialSyncCursor").taskChannel,
                                type_: (e || (e = o("I64"))).of_int32(a)
                            })
                        } catch (e) {
                            if (p != null && p !== "default") {
                                var f = p + "." + (s || (s = o("LSIntEnum"))).toNumber(o("LSMailboxInitialSyncCursor").taskChannel) + "." + a.toString();
                                o("MWPBumpEntityKey").bumpEntityKeyWithAppId("messenger.lightspeed", f + ".exception"), e.RE_EXN_ID === o("LSPlatformRealtimeTransport").Timeout ? o("MWPBumpEntityKey").bumpEntityKeyWithAppId("messenger.lightspeed", f + ".exception.timeout") : e.RE_EXN_ID === o("LSPlatformRealtimeTransport").NotConnected && o("MWPBumpEntityKey").bumpEntityKeyWithAppId("messenger.lightspeed", f + ".exception.notconnected")
                            }
                            e.RE_EXN_ID === o("LSPlatformRealtimeTransport").Timeout ? o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_tasks", "send_fail_timeout") : e.RE_EXN_ID === o("LSPlatformRealtimeTransport").NotConnected ? (o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_tasks", "send_fail_notconnected"), r("FBLogger")("messenger_web").warn("Publishing a task to the server not connected")) : (o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_tasks", "send_fail_generic"), r("FBLogger")("messenger_web").warn("Error while publishing a task for request: %s, error %s", a, JSON.stringify(e))), yield this.$12(t.queue_name)
                        }
                        if (m != null && m.type === "taskresponse") try {
                            var g = m.downloadTask,
                                h = m.payload,
                                y = {
                                    experiments: h.ex,
                                    sp: h.sp,
                                    syncScript: h.payload,
                                    target: h.target,
                                    taskNames: l.map(function(e) {
                                        return e.label
                                    }).filter(Boolean)
                                };
                            yield this.$6.evalWhenReady(g, y), yield this.$13(t.queue_name), (c || (c = r("JSScheduler"))).scheduleLoggingPriCallback(function() {
                                return i && (n("cr:6668") == null ? void 0 : n("cr:6668").recordTaskSent(i.tasks, h.payload))
                            })
                        } catch (e) {
                            o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_tasks", "handle_task_failure"), r("FBLogger")("messenger_web").catching(e).mustfix("Encountered an error while processing a task response via realtime transport"), (e == null ? void 0 : e.name) === "dynamic_sproc_loading_timeout" && r("gkx")("14417") ? yield this.$14(t.queue_name): yield this.$12(t.queue_name)
                        }
                    }
                });

                function a(e, n) {
                    return t.apply(this, arguments)
                }
                return a
            })(), a.decideWhatToDoWithTask = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, a, i) {
                    var l = this,
                        s = yield r("MWPBeginHandlingPendingTasksForQueue")(e, {
                            fireAndForgetTask: i,
                            ignoreSoftDelay: !1,
                            queueName: t,
                            transportKey: a
                        });
                    r("promiseDone")(n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                        for (var e of s) yield l.$18(o("LSShape").toRecord(e))
                    })())
                });

                function t(t, n, r, o) {
                    return e.apply(this, arguments)
                }
                return t
            })(), a.$18 = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
                    var a = this.$5,
                        i = this.$19;

                    function l(t, n) {
                        a.schedule(function() {
                            r("promiseDone")(i(t, !1))
                        }, t, n != null ? (e || (e = o("I64"))).to_float(n) : d)
                    }
                    var s = (e || (e = o("I64"))).to_int32(t.work_item_type);
                    switch (s) {
                        case 1:
                            yield this.$17(t, 3);
                            break;
                        case 5:
                            yield this.$16(t, 4);
                            break;
                        case 3:
                            l(t.queue_name, t.next_sync_ms);
                            break;
                        case 2:
                            yield n("cr:4031").handleLSWork(this.$1, t, o("CurrentMessengerUser").getAccountID());
                            break;
                        case 4:
                            break;
                        default:
                            r("FBLogger")("messenger_web").warn("Unknown Task type of %s", s)
                    }
                });

                function a(e) {
                    return t.apply(this, arguments)
                }
                return a
            })(), a.$9 = function() {
                var e = this,
                    t = this.$1;
                return this.$2.onReconnect(function(a) {
                    o("LSMailboxInitialSyncCursor").isWebApp && a === 3 && r("qex")._("2082") === !0 || (r("promiseDone")(t.runInTransaction((function() {
                        var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                            var t = yield o("ReQL").toArrayAsync(o("ReQL").fromTableAscending(e.network_requests).bounds({
                                gte: o("ReQL").key("")
                            }));
                            yield(u || (u = n("Promise"))).all(t.map(function(t) {
                                var n = t.taskQueueName;
                                return r("LSHandleTaskSendFailureForQueue2")(e, n)
                            }))
                        });
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    })(), "readwrite", void 0, void 0, i.id + ":481")), e.$10())
                })
            }, a.$10 = function() {
                var e = this;
                o("MWPlatformTaskUtils").checkAllPendingTasksForWork(this.$1, function(t) {
                    var n = t.queueName;
                    return e.decideWhatToDoWithTask(e.$1, n)
                })
            }, a.cleanup = function() {
                this.$7()
            }, t
        })();
    l.default = _
}), 98)
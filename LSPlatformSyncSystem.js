__d("LSPlatformSyncSystem", ["FBLogger", "I64", "LSBeginHandlingSyncForSyncGroupStoredProcedure", "LSBeginHandlingSyncStoredProcedure", "LSDatabaseProviderType", "LSFactory", "LSIntEnum", "LSJson", "LSMailboxInitialSyncCursor", "LSPlatformGraphQLTransport", "LSPlatformRealtimeTransport", "LSPlatformRequestId", "LSPlatformRequestScheduler", "LSPlatformServerResponseHandler", "LSShape", "LSVec", "MWPBumpEntityKey", "MessengerLogHistory", "Promise", "ReQL", "asyncToGeneratorRuntime", "gkx", "promiseDone", "qex", "throttle"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;

    function c(t, a, l, c, d, m) {
        var p = o("MessengerLogHistory").getInstance("client_sync"),
            _ = new(r("LSPlatformServerResponseHandler"))(l),
            f = o("LSDatabaseProviderType").isProviderPersisted(t),
            g = function(r) {
                return t.runInTransaction((function() {
                    var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                        var t = yield o("ReQL").firstAsync(o("ReQL").fromTableAscending(e.network_requests).getKeyRange("", r));
                        t != null && (yield e.network_requests.put({
                            epochId: void 0,
                            failureCount: (s || (s = o("I64"))).add(t.failureCount, s.one),
                            lastDelayedRequestTimestampMs: t.lastDelayedRequestTimestampMs,
                            lastSentTimestampMs: t.lastSentTimestampMs,
                            lastSyncRequestTimestampMs: t.lastSyncRequestTimestampMs,
                            networkTaskIdentifier: t.networkTaskIdentifier,
                            syncDatabaseId: t.syncDatabaseId,
                            taskQueueName: t.taskQueueName
                        }))
                    });
                    return function(t) {
                        return e.apply(this, arguments)
                    }
                })(), "readwrite", void 0, void 0, i.id + ":78")
            },
            h = new(r("LSPlatformRequestScheduler")),
            y = (function() {
                var i = n("asyncToGeneratorRuntime").asyncToGenerator(function*(i, p) {
                    var g = o("LSShape").toRecord(p),
                        h = o("LSShape").toRecord(g.request_payload),
                        y = g.type,
                        C = r("LSPlatformRequestId").generate(),
                        b = o("LSJson").stringify(o("LSShape").ofRecord({
                            database: h.database,
                            epoch_id: h.epoch_id,
                            failure_count: h.failure_count,
                            last_applied_cursor: h.last_applied_cursor,
                            sync_params: h.sync_params,
                            version: (s || (s = o("I64"))).of_string(c)
                        })),
                        v = (s || (s = o("I64"))).equal(i.sync_group_id, (u || (u = o("LSIntEnum"))).ofNumber(1)) && r("gkx")("26386") === !0;
                    if (!v && i.skip_realtime_gateway) {
                        var S = yield o("LSPlatformGraphQLTransport").publish(d, C, y, b, m), R = S[0], L = S[1], E = S[2], k = S[3], I = {
                            experiments: E,
                            syncScript: L,
                            target: k
                        };
                        return f ? _.maybeEvalInOrderReceived(R, I) : l(I)
                    } else {
                        var T = yield o("ReQL").firstAsync(o("ReQL").fromTableAscending(t.tables.sync_groups).getKeyRange(i.sync_group_id)), D = (u || (u = o("LSIntEnum"))).ofNumber(2), x = (s || (s = o("I64"))).to_int32(h.database), $ = o("LSMailboxInitialSyncCursor").dgwDisabledSyncGroups.split(",").includes(String(x)), P;
                        T != null && (s || (s = o("I64"))).equal(T.syncChannel, D) ? P = D : P = $ ? (u || (u = o("LSIntEnum"))).ofNumber(1) : o("LSMailboxInitialSyncCursor").syncChannel;
                        var N = r("qex")._("2071");
                        if (T != null && N != null && N !== "default") {
                            var M = (u || (u = o("LSIntEnum"))).unwrapIntEnum(y);
                            if (M === 1 || M === 2 || M === 5) {
                                var w = N + "." + (u || (u = o("LSIntEnum"))).toNumber(P) + "." + u.toNumber(y) + "." + u.toNumber(T.groupId);
                                o("MWPBumpEntityKey").bumpEntityKeyWithAppId("messenger.lightspeed", w)
                            }
                        }
                        return a.publish({
                            databaseType: x,
                            payload: b,
                            queueName: void 0,
                            requestId: C,
                            syncChannel: P,
                            type_: y
                        }).then(function() {
                            return (e || (e = n("Promise"))).resolve()
                        })
                    }
                });
                return function(t, n) {
                    return i.apply(this, arguments)
                }
            })(),
            C = function(l) {
                var a = function(n) {
                        return t.runInTransaction(function(e) {
                            return r("LSBeginHandlingSyncForSyncGroupStoredProcedure")(r("LSFactory")(e), {
                                ignoreSoftDelay: !1,
                                syncGroupId: n
                            })
                        }, "readwrite", void 0, void 0, i.id + ":216").then(function(e) {
                            return C(e[0])
                        })
                    },
                    c = function(t, n) {
                        h.schedule(function() {
                            r("promiseDone")(a(t))
                        }, (s || (s = o("I64"))).to_string(t), s.to_float(n))
                    },
                    d = o("LSShape").toRecord(l),
                    m = d.work_item_type;
                if ((s || (s = o("I64"))).equal(m, (u || (u = o("LSIntEnum"))).ofNumber(1)) || (s || (s = o("I64"))).equal(m, (u || (u = o("LSIntEnum"))).ofNumber(5))) {
                    var _ = r("qex")._("2071");
                    if (_ != null && _ !== "default") {
                        var f = _ + "." + (u || (u = o("LSIntEnum"))).toNumber(o("LSMailboxInitialSyncCursor").syncChannel);
                        o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_sync", f)
                    }
                    var b = d.network_payload;
                    return b != null ? y(d, b).catch(function(e) {
                        if (_ != null && _ !== "default") {
                            var t = _ + "." + (u || (u = o("LSIntEnum"))).toNumber(o("LSMailboxInitialSyncCursor").syncChannel);
                            o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_sync", t + ".exception"), e.RE_EXN_ID === o("LSPlatformRealtimeTransport").Timeout ? o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_sync", t + ".exception.timeout") : e.RE_EXN_ID === o("LSPlatformRealtimeTransport").NotConnected && o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_sync", t + ".exception.notconnected")
                        }
                        if (e.message === o("LSPlatformGraphQLTransport").ServerError) o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_sync", "send_sync_request_graphql_error");
                        else if (e.RE_EXN_ID === o("LSPlatformRealtimeTransport").Timeout || e.RE_EXN_ID === o("LSPlatformRealtimeTransport").NotConnected) o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_sync", "send_sync_request_timeout_or_disc"), p.debug("Publish timed out");
                        else if (o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_sync", "send_sync_request_other_error"), e instanceof Error) r("FBLogger")("messenger_web").catching(e).mustfix("Encountered an JS error while publishing a LS sync request");
                        else {
                            var n = "";
                            try {
                                n = JSON.stringify(e)
                            } catch (e) {}
                            r("FBLogger")("messenger_web").mustfix("Encountered an JS error while publishing a LS sync request %s", n)
                        }
                        return o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_sync", "handleSyncFailure." + (u || (u = o("LSIntEnum"))).toNumber(o("LSShape").toRecord(b).type) + "." + u.toNumber(d.sync_group_id)), g(d.sync_group_id).then(function() {
                            return a(d.sync_group_id)
                        })
                    }) : (r("FBLogger")("ls_web_init").mustfix("Expected networkpayload for sync request but didn't get any"), (e || (e = n("Promise"))).resolve())
                }
                if (!(s || (s = o("I64"))).equal(m, (u || (u = o("LSIntEnum"))).ofNumber(3))) return (s || (s = o("I64"))).equal(m, (u || (u = o("LSIntEnum"))).ofNumber(4)) || !(s || (s = o("I64"))).equal(m, (u || (u = o("LSIntEnum"))).ofNumber(2)) || r("FBLogger")("ls_web_init").mustfix("Native handling for sync group not implemented yet"), (e || (e = n("Promise"))).resolve();
                var v = d.next_sync_ms;
                return v != null ? (c(d.sync_group_id, v), (e || (e = n("Promise"))).resolve()) : (r("FBLogger")("ls_web_init").mustfix("Expected delay for delayed sync request but didn't get any"), (e || (e = n("Promise"))).resolve())
            },
            b = function(o) {
                return (e || (e = n("Promise"))).all(r("LSVec").toArray(o[0]).map(function(e) {
                    return C(e)
                }))
            },
            v = function() {
                r("promiseDone")(t.runInTransaction(function(e) {
                    return r("LSBeginHandlingSyncStoredProcedure")(r("LSFactory")(e), {
                        ignoreSoftDelay: !1
                    })
                }, "readwrite", void 0, void 0, i.id + ":393").then(b))
            },
            S = r("throttle")(v, 500),
            R = function() {
                return o("ReQL").fromTableAscending(t.tables.sync_groups).subscribe(function() {
                    return S()
                })
            },
            L = function() {
                return a.subscribeToNonTaskResponses(function(e, t) {
                    var n = t.ex,
                        a = t.payload,
                        i = {
                            experiments: n,
                            sp: t.sp,
                            syncScript: a,
                            target: t.target
                        };
                    r("promiseDone")(_.maybeEvalInOrderReceived(e, i), function() {
                        return S()
                    }, function(e) {
                        if (o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_sync", "handle_sync_response_failure"), e instanceof Error) r("FBLogger")("messenger_web").catching(e).mustfix("JS error encountered handling response from MQTT (pdb=%s): %s", f, e.message);
                        else {
                            var t = "";
                            try {
                                t = JSON.stringify(e)
                            } catch (e) {}
                            r("FBLogger")("messenger_web").mustfix("JS error encountered handling response from MQTT (pdb=%s): %s", f, t)
                        }
                    })
                })
            },
            E = function() {
                return a.onReconnect(function(a) {
                    o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_sync", "resume_sync_reconnect"), !(o("LSMailboxInitialSyncCursor").isWebApp && a === 1 && r("qex")._("2072") === !0 && r("qex")._("2080") === !0) && (p.debug("Sync System reconnecting"), r("promiseDone")(t.runInTransaction((function() {
                        var a = n("asyncToGeneratorRuntime").asyncToGenerator(function*(a) {
                            var i, l = yield(i = o("ReQL")).toArrayAsync(i.mergeJoin(i.fromTableAscending(t.tables.sync_groups), i.fromTableAscending(t.tables.network_requests).getKeyRange("")));
                            return yield(e || (e = n("Promise"))).all(l.map(function(e) {
                                var t = e[1];
                                return a.network_requests.put({
                                    epochId: void 0,
                                    failureCount: t.failureCount,
                                    lastDelayedRequestTimestampMs: t.lastDelayedRequestTimestampMs,
                                    lastSentTimestampMs: t.lastSentTimestampMs,
                                    lastSyncRequestTimestampMs: t.lastSyncRequestTimestampMs,
                                    networkTaskIdentifier: t.networkTaskIdentifier,
                                    syncDatabaseId: t.syncDatabaseId,
                                    taskQueueName: t.taskQueueName
                                })
                            })), r("LSBeginHandlingSyncStoredProcedure")(r("LSFactory")(a), {
                                ignoreSoftDelay: !1
                            })
                        });
                        return function(e) {
                            return a.apply(this, arguments)
                        }
                    })(), "readwrite", void 0, void 0, i.id + ":487").then(b)))
                })
            },
            k = R(),
            I = L(),
            T = E();
        return S(), {
            cleanup: function() {
                k(), T(), I()
            }
        }
    }
    l.default = c
}), 98)
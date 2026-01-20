__d("LSPlatformHardcodedInitSync", ["CurrentMessengerUser", "FBLogger", "I64", "IGDWebUtils", "LSDatabaseAfterInitSyncSingleton", "LSDatabaseProviderType", "LSDict", "LSIntEnum", "LSJson", "LSPlatformArmadilloUtils", "LSPlatformGraphQLTransport", "LSPlatformLsInitLog", "LSSyncError", "MWPBumpEntityKey", "MetaConfig", "Promise", "QuickPerformanceLogger", "ReQL", "WAPromiseDelays", "asyncToGeneratorRuntime", "err", "getErrorSafe", "gkx", "isArmadillo", "isInstamadillo", "isRegisterArmadilloOnIgEnabled", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d = 5,
        m = r("isArmadillo")() || r("isRegisterArmadilloOnIgEnabled")() && !r("isInstamadillo")(),
        p = r("gkx")("20017") ? r("gkx")("22843") : !0,
        _ = !o("CurrentMessengerUser").isWorkUser() && !o("IGDWebUtils").isOnInstagramWeb() ? p : !1,
        f = [1, m ? 95 : null, _ ? 104 : null].filter(Boolean);

    function g(e) {
        return e.runInTransaction((function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                return (c || (c = n("Promise"))).all(f.map(function(t) {
                    return e.network_requests.put({
                        epochId: void 0,
                        failureCount: (s || (s = o("I64"))).zero,
                        lastDelayedRequestTimestampMs: void 0,
                        lastSentTimestampMs: s.zero,
                        lastSyncRequestTimestampMs: s.zero,
                        networkTaskIdentifier: void 0,
                        syncDatabaseId: (u || (u = o("LSIntEnum"))).ofNumber(t),
                        taskQueueName: ""
                    })
                }))
            });
            return function(t) {
                return e.apply(this, arguments)
            }
        })(), "readwrite", void 0, void 0, i.id + ":76").then(function() {
            return (c || (c = n("Promise"))).resolve()
        })
    }

    function h(e, t) {
        return o("ReQL").firstAsync(o("ReQL").fromTableAscending(e.network_requests).getKeyRange("", (u || (u = o("LSIntEnum"))).ofNumber(t)))
    }

    function y(e) {
        return e.runInTransaction(function(e) {
            return (c || (c = n("Promise"))).all(f.map(function(t) {
                return h(e, t).then(function(t) {
                    return t != null ? e.network_requests.put({
                        epochId: (s || (s = o("I64"))).zero,
                        failureCount: t.failureCount,
                        lastDelayedRequestTimestampMs: t.lastDelayedRequestTimestampMs,
                        lastSentTimestampMs: t.lastSentTimestampMs,
                        lastSyncRequestTimestampMs: t.lastSyncRequestTimestampMs,
                        networkTaskIdentifier: t.networkTaskIdentifier,
                        syncDatabaseId: t.syncDatabaseId,
                        taskQueueName: t.taskQueueName
                    }) : (c || (c = n("Promise"))).resolve()
                })
            })).then(function() {})
        }, "readwrite", "ui", void 0, i.id + ":111")
    }

    function C(e) {
        return o("LSDatabaseProviderType").isProviderPersisted(e) && r("MetaConfig")._("76") ? e.runInTransaction((function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                var t = yield h(e, 1);
                t != null && (yield e.network_requests.put({
                    epochId: void 0,
                    failureCount: t.failureCount,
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
        })(), "readwrite", "ui", void 0, i.id + ":144") : (c || (c = n("Promise"))).resolve()
    }

    function b(t) {
        o("CurrentMessengerUser").isWorkUser() && (e || (e = r("QuickPerformanceLogger"))).markerPoint(r("qpl")._(1036588047, "310"), t)
    }

    function v(e, t) {
        return o("ReQL").firstAsync(o("ReQL").fromTableAscending(e.tables.sync_groups).getKeyRange((u || (u = o("LSIntEnum"))).ofNumber(t)))
    }

    function S(e, t, n, a) {
        return new(r("LSDict"))().set("database", (u || (u = o("LSIntEnum"))).ofNumber(e)).set("epoch_id", (s || (s = o("I64"))).zero).set("last_applied_cursor", n).set("sync_params", a != null ? a : "{}").set("version", s.of_string(t))
    }

    function R(e) {
        var t = 0,
            n = 0,
            r = function(a) {
                return n++, n === e && o("LSPlatformLsInitLog").addPoint("gql_fetch_end"), t === 0 && o("LSPlatformLsInitLog").addPoint("gql_deps_start"), a.then(function() {
                    t === 0 && (o("LSPlatformLsInitLog").addPoint("ls_sync_execute_start"), o("LSPlatformLsInitLog").LsSync.markStart()), t++, t === e && o("LSPlatformLsInitLog").addPoint("gql_deps_end")
                })
            };
        return r
    }
    var L = function() {
            return [(c || (c = n("Promise"))).resolve(), "", void 0, void 0]
        },
        E = [],
        k = [];

    function I(e, t, n, r, o) {
        return T.apply(this, arguments)
    }

    function T() {
        return T = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a, i, l, p) {
            p === void 0 && (p = 0);
            try {
                var f = o("CurrentMessengerUser").isWorkUser();
                yield y(i);
                var h = [1, m ? 95 : void 0, _ ? 104 : void 0],
                    T = yield(c || (c = n("Promise"))).all(h.map(function(e) {
                        return e != null ? v(i, e) : void 0
                    })), D = T[0], x = T[1], $ = T[2], P = D == null ? void 0 : D.currentCursor, N = x == null ? void 0 : x.currentCursor, M = $ == null ? void 0 : $.currentCursor, w = S(1, t.schemaVersion, P, t.syncParams.mailbox), A = S(95, t.schemaVersion, N, t.syncParams.e2ee), F = S(104, t.schemaVersion, M, t.syncParams.communityExclusive), O = {
                        string: {
                            mailboxSync: P != null ? "resume" : "init"
                        }
                    };
                f && (e || (e = r("QuickPerformanceLogger"))).markerAnnotate(r("qpl")._(1036588047, "310"), O), o("LSPlatformLsInitLog").addPoint("ls_sync_start", O), o("LSPlatformArmadilloUtils").reportSyncStart(), o("LSPlatformLsInitLog").addPoint("gql_fetch_start"), b("start_contact"), b("start_mailbox");
                var B = R(1 + (m ? 1 : 0) + (_ ? 1 : 0)),
                    W = p === 0 ? void 0 : {
                        fetchPolicy: "network-only"
                    },
                    q = P != null ? (u || (u = o("LSIntEnum"))).ofNumber(2) : (u || (u = o("LSIntEnum"))).ofNumber(1),
                    U = o("LSPlatformGraphQLTransport").publish(l, 0, q, o("LSJson").stringify(w), t.executeGraphQLLightSpeedRequest, W).then((function() {
                        var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                            return b("mailbox_synced"), o("LSPlatformLsInitLog").addPoint("gql_mailbox_fetch_end"), yield B(e[0]), e
                        });
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    })()).catch(function(e) {
                        var t;
                        return o("LSPlatformArmadilloUtils").reportInitSyncFailure(e), o("LSPlatformLsInitLog").addPoint("gql_mailbox_fetch_failed", {
                            string: {
                                gql_mailbox_fetch_fail_reason: (t = e.message) != null ? t : "unknown"
                            }
                        }), r("FBLogger")("messenger_web").catching(e).mustfix("Failed to sync mailbox"), L()
                    });
                o("LSPlatformLsInitLog").addAnnotations({
                    int: {
                        mailbox_sync_request_type: (s || (s = o("I64"))).to_int32(q)
                    }
                });
                var V = m ? o("LSPlatformGraphQLTransport").publish(l, 2, N != null ? (u || (u = o("LSIntEnum"))).ofNumber(2) : (u || (u = o("LSIntEnum"))).ofNumber(1), o("LSJson").stringify(A), t.executeGraphQLLightSpeedRequest, W).then((function() {
                        var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                            return o("LSPlatformLsInitLog").addPoint("gql_e2ee_fetch_end"), yield B(e[0]), e
                        });
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    })()).catch(function(e) {
                        var t;
                        return o("LSPlatformArmadilloUtils").reportInitSyncFailure(e), o("LSPlatformLsInitLog").addPoint("gql_e2ee_fetch_failed", {
                            string: {
                                gql_e2ee_fetch_fail_reason: (t = e.message) != null ? t : "unknown"
                            }
                        }), r("FBLogger")("messenger_web").catching(e).mustfix("Failed to sync e2ee mailbox"), L()
                    }) : (c || (c = n("Promise"))).resolve(L()),
                    H = _ ? o("LSPlatformGraphQLTransport").publish(l, 3, M != null ? (u || (u = o("LSIntEnum"))).ofNumber(2) : (u || (u = o("LSIntEnum"))).ofNumber(1), o("LSJson").stringify(F), t.executeGraphQLLightSpeedRequest).then((function() {
                        var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                            return o("LSPlatformLsInitLog").addPoint("gql_cm_fetch_end"), yield B(e[0]), e
                        });
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    })()).catch(function(e) {
                        var t;
                        return o("LSPlatformArmadilloUtils").reportInitSyncFailure(e), o("LSPlatformLsInitLog").addPoint("gql_cm_fetch_failed", {
                            string: {
                                gql_cm_fetch_fail_reason: (t = e.message) != null ? t : "unknown"
                            }
                        }), r("FBLogger")("messenger_web").catching(e).mustfix("Failed to sync Community Exclusive mailbox"), L()
                    }) : (c || (c = n("Promise"))).resolve(L()),
                    G = yield c.all([U, V, H]);
                for (var z of G) {
                    var j = z[0],
                        K = z[1],
                        Q = z[2],
                        X = z[3];
                    K !== "" && (yield a({
                        experiments: Q,
                        priority: "ui",
                        syncScript: K,
                        target: X
                    }))
                }
                var Y = [];
                r("gkx")("20016") && (Y.push({
                    name: "mailbox",
                    syncError: o("LSSyncError").getLastSyncError(1)
                }), Y.push({
                    name: "communityExclusive",
                    syncError: o("LSSyncError").getLastSyncError(104)
                }), Y.push({
                    name: "e2ee",
                    syncError: o("LSSyncError").getLastSyncError(95)
                }));
                for (var J of Y) {
                    var Z, ee = (Z = J.syncError) == null ? void 0 : Z.get("error_msg");
                    if (ee != null) throw E.push(J.name), o("LSPlatformLsInitLog").addAnnotations({
                        string_array: {
                            failedGqlQuery: E
                        }
                    }), r("err")(String(ee))
                }
                P != null && (yield C(i)), o("LSPlatformLsInitLog").LsSync.markEnd(), b("sync_completed"), o("LSPlatformLsInitLog").addPoint("ls_sync_execute_end"), o("LSPlatformArmadilloUtils").reportSyncEnd(), o("LSPlatformLsInitLog").addPoint("ls_sync_end"), m && o("LSPlatformArmadilloUtils").occamadilloInitEnd(), o("MWPBumpEntityKey").bumpEntityKeyWithAppId("mw_graphql", "init_sync.success"), o("MWPBumpEntityKey").bumpEntityKeyWithAppId("mw_ls", "init_sync.success"), o("LSDatabaseAfterInitSyncSingleton").resolveInitSync(c.resolve(i))
            } catch (e) {
                var te, ne = r("getErrorSafe")(e);
                if (k.push((te = ne.message) != null ? te : "unknown"), p <= d && r("gkx")("20017")) return o("LSPlatformLsInitLog").addPoint("ls_sync_retry_" + p, {
                    int: {
                        retryCount: p
                    },
                    string_array: {
                        retryReasons: k
                    }
                }), o("LSSyncError").clearSyncErrors(), o("WAPromiseDelays").delayMs(p * 1e3).then(function() {
                    return I(t, a, i, l, p + 1)
                });
                o("MWPBumpEntityKey").bumpEntityKeyWithAppId("mw_ls", "init_sync.fail"), b("sync_failed"), o("LSPlatformLsInitLog").fail("init_sync_failure", ne);
                try {
                    o("LSPlatformArmadilloUtils").reportInitSyncFailure(ne)
                } catch (e) {}
                return r("FBLogger")("messenger_web").catching(ne).mustfix("Encountered an error while performining preloaded init sync request via graphql"), g(i)
            }
        }), T.apply(this, arguments)
    }
    l.sendHardcodedInitSync = I
}), 98)
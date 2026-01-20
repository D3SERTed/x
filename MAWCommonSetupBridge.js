__d("MAWCommonSetupBridge", ["BroadcastChannelFallback", "BrowserLockManager", "CurrentAppID", "CurrentUser", "FBLogger", "I64", "LSDatabaseSingleton", "LSIntEnum", "LSMessagingThreadAttributionType", "MAWBridge", "MAWChatJid", "MAWCrossWorkerPortal", "MAWCurrentUser", "MAWDbMedia", "MAWInit", "MAWJobActionsV2", "MAWMIC", "MAWReportSendMessageSuccessResult", "MAWThreadCutover", "MAWThreadUtils", "MWLogSend", "ODS", "Promise", "QPLEvent", "QPLUserFlow", "WACrossWorkerPortal", "WADevToolMessageChannel", "WADevToolsBridge", "WAExceededStorageQuota", "WAJids", "cr:2691", "gkx", "justknobx", "pageID", "performanceAbsoluteNow", "promiseDone", "requireDeferred", "shouldUseMAWSharedWorker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d, m, p, _, f = r("requireDeferred")("MAWMainThreadLogger").__setRef("MAWCommonSetupBridge"),
        g = new Set([25312111, 25311870]),
        h = new Map,
        y = new Map([
            [(_ = o("MAWDbMedia")).MEDIA_TYPE.IMAGE, 8],
            [_.MEDIA_TYPE.VIDEO, 10],
            [_.MEDIA_TYPE.GIF, 6],
            [_.MEDIA_TYPE.STICKER, 4],
            [_.MEDIA_TYPE.PTT, 11],
            [_.MEDIA_TYPE.DOCUMENT_FILE, 9]
        ]),
        C = new Set([25312150, 25313100, 1056840931, 25299294]),
        b = function() {
            return (p || (p = r("performanceAbsoluteNow")))() - Date.now()
        },
        v = b();

    function S(e, t, n) {
        return (s || (s = o("LSDatabaseSingleton"))).LSDatabaseSingleton.then(function(a) {
            return o("MAWThreadCutover").isCutoverSecureThreadFromChatJid(a, e).then(function(e) {
                r("QPLUserFlow").addAnnotations(t, {
                    bool: {
                        is_cutover: e
                    }
                }, {
                    instanceKey: n
                })
            })
        })
    }
    var R = /[^a-zA-Z0-9._-]/g,
        L = /[.]+/g,
        E = /[\s_.-]+/g;

    function k(e) {
        return e.replace(E, ".").replace(R, "").replace(L, ".")
    }
    var I = {
            broadcastChannelFallback: function(t) {
                var e = t.event,
                    n = t.namespace;
                o("BroadcastChannelFallback").handleBroadcastChannelFallbackMessage(n, e)
            },
            handleMessageSendResult: function(t) {
                t.success && o("MAWReportSendMessageSuccessResult").reportSendMessageSuccessResult(t.report)
            },
            log: function(t) {
                var e = t.logLevel,
                    n = t.logString,
                    r = t.tags,
                    a = r.length > 0,
                    i = "" + (o("CurrentAppID").getAppID() || "unknown");
                switch (e) {
                    case "count":
                        (u || (u = o("ODS"))).bumpEntityKey(3185, k("e2ee." + (a ? r.join(".") : n)), k("count." + (a ? n + "." + i : i)), 1), f.onReadyImmediately(function(e) {
                            var t = e.count;
                            return t(n, r)
                        });
                        return;
                    case "log":
                        f.onReadyImmediately(function(e) {
                            var t = e.info;
                            return t(n, r)
                        });
                        return;
                    case "warn":
                        f.onReadyImmediately(function(e) {
                            var t = e.warn;
                            return t(n, r)
                        });
                        return;
                    case "logRestricted":
                        f.onReadyImmediately(function(e) {
                            var t = e.logRestricted;
                            return t(n, r)
                        });
                        return;
                    case "debug":
                        break;
                    case "error":
                        break;
                    default:
                        break
                }
            },
            logError: function(t) {
                var e = t.entriesToReport,
                    n = t.framesToPop,
                    r = t.logString,
                    o = t.message,
                    a = t.stack,
                    i = t.tags;
                f.onReadyImmediately(function(t) {
                    var l = t.logError;
                    return l(r, i, o, a, n, e)
                })
            },
            odsBumpEntityKey: function(t) {
                var e = t.amount,
                    n = t.entity,
                    r = t.key;
                (u || (u = o("ODS"))).bumpEntityKey(3185, n, r + "." + (o("CurrentAppID").getAppID() || "unknown"), e)
            },
            onJobFinished: function(t) {
                switch (t.type === "createGroup" && t.originalArgs.key != null && o("MAWJobActionsV2").recentFinishedJobsCache.set(t.originalArgs.key, t.result), t.type) {
                    case "sendAppData": {
                        var e, n = t.originalArgs,
                            a = t.result;
                        (e = n.args.contents.actions) == null || e.forEach(function(e) {
                            var t = e.messageAction;
                            t == null || t.type !== "delete_for_me" || a.type !== "not_sent" || h.set(a.appDataExternalId, {
                                chatJid: t.protocolMsgId.chat,
                                externalId: t.protocolMsgId.externalId,
                                type: "deleteMsgForMe"
                            })
                        });
                        break
                    }
                }
                if (t.type === "sendWrittenAppData") {
                    var i = t.originalArgs.appDataExternalId,
                        l = h.get(i);
                    if (h.delete(i), l != null && l.type === "deleteMsgForMe" && t.result.type === "success") {
                        var u = l.chatJid,
                            m = l.externalId,
                            p = o("MAWThreadUtils").getLSThreadTypeFromJid(u);
                        r("promiseDone")((s || (s = o("LSDatabaseSingleton"))).LSDatabaseSingleton.then(function(e) {
                            r("promiseDone")(o("MAWChatJid").toThreadKey(e.tables, u, "MAWCommonSetupBridge::sendWrittenAppData").then(function(t) {
                                o("MWLogSend").log(e, {
                                    actor: (c || (c = o("I64"))).of_string(o("MAWCurrentUser").getID()),
                                    attachmentFbids: [],
                                    attachmentType: 25,
                                    backend: 1,
                                    hasReply: !1,
                                    messagingThreadId: c.to_string(t),
                                    offlineThreadingId: m,
                                    sendType: 3,
                                    source: (d || (d = o("LSIntEnum"))).ofNumber(r("LSMessagingThreadAttributionType").UNKNOWN),
                                    threadKey: t,
                                    threadType: p
                                })
                            }))
                        }))
                    }
                }
            },
            qplEvent: function(a) {
                var t, i = a.action,
                    l = a.annotations,
                    s = a.debugInfo,
                    u = a.error,
                    c = a.event,
                    d = a.instanceKey,
                    p = a.performanceAndDateSkew,
                    _ = a.timeoutInMs,
                    f = a.timestamp;
                if (!(!r("CurrentUser").isEmployee() && g.has((m || (m = o("QPLEvent"))).getMarkerId(c)))) {
                    var h = d || 0,
                        y = l == null || (t = l.string) == null ? void 0 : t.jid,
                        R = y != null ? o("WAJids").validateChatJid(y) : void 0,
                        L = C.has((m || (m = o("QPLEvent"))).getMarkerId(c)) && R != null ? S(R, c, h) : (e || (e = n("Promise"))).resolve(),
                        E = f != null && p != null && r("gkx")("8334") ? f + p - v + b() : f;
                    switch (i.type) {
                        case "start":
                            r("QPLUserFlow").start(c, {
                                annotations: babelHelpers.extends({}, l || {}, {
                                    bool: babelHelpers.extends({}, (l == null ? void 0 : l.bool) || {}, {
                                        isArmadilloPublicLaunchUser: r("gkx")("23405"),
                                        isDev: 0,
                                        isGifSearchEnbled: !0,
                                        isLockApiSupported: r("BrowserLockManager") != null,
                                        isRestoreDBEnabled: r("gkx")("23906"),
                                        isTlcPublicUser: o("MAWCurrentUser").isTlcPublicUser(),
                                        s_pdb: r("gkx")("8483"),
                                        useSharedWorker: o("shouldUseMAWSharedWorker").shouldUseMAWSharedWorker()
                                    })
                                }),
                                instanceKey: h,
                                timeoutInMs: _,
                                timestamp: E
                            });
                            break;
                        case "success": {
                            r("QPLUserFlow").addAnnotations(c, {
                                bool: {
                                    exceededStorageQuota: o("WAExceededStorageQuota").getExceededStorageQuota(),
                                    isRelaxedDurability: !0
                                }
                            }, {
                                instanceKey: h
                            }), L.finally(function() {
                                r("QPLUserFlow").endSuccess(c, {
                                    annotations: l,
                                    instanceKey: h,
                                    timestamp: E
                                })
                            });
                            break
                        }
                        case "cancel": {
                            r("QPLUserFlow").addAnnotations(c, {
                                bool: {
                                    exceededStorageQuota: o("WAExceededStorageQuota").getExceededStorageQuota(),
                                    isRelaxedDurability: !0
                                }
                            }, {
                                instanceKey: h
                            }), L.finally(function() {
                                r("QPLUserFlow").endCancel(c, {
                                    annotations: l,
                                    cancelReason: i.cancelReason,
                                    instanceKey: h,
                                    timestamp: E
                                })
                            });
                            break
                        }
                        case "point":
                            l && r("QPLUserFlow").addAnnotations(c, l, {
                                instanceKey: h
                            }), (m || (m = o("QPLEvent"))).getMarkerId(c) === 1056839232 ? o("MAWMIC").addPoint(i.name, E) : r("QPLUserFlow").addPoint(c, i.name, {
                                instanceKey: h,
                                timestamp: E
                            });
                            break;
                        case "annotations":
                            r("QPLUserFlow").addAnnotations(c, l != null ? l : {}, {
                                instanceKey: h
                            });
                            break;
                        case "failure":
                            r("QPLUserFlow").addAnnotations(c, {
                                bool: {
                                    exceededStorageQuota: o("WAExceededStorageQuota").getExceededStorageQuota(),
                                    isRelaxedDurability: !0
                                },
                                string: {
                                    failureReason: i.name
                                }
                            }, {
                                instanceKey: h
                            }), L.finally(function() {
                                r("QPLUserFlow").endFailure(c, i.name, {
                                    annotations: l,
                                    instanceKey: h,
                                    timestamp: E
                                })
                            });
                            break;
                        case "error":
                            r("QPLUserFlow").markError(c, i.name, {
                                debugInfo: s,
                                error: u,
                                instanceKey: h
                            });
                            break;
                        default:
                            throw r("FBLogger")("messenger_web").mustfixThrow("Bridge sends unreachable qplEvent action type")
                    }
                }
            }
        },
        T = function(t, n) {
            return t.push(n), t
        },
        D = function(t) {
            var e = t.customizeEventHandlers,
                a = t.worker;
            o("MAWInit").MAWInit.logPoint("bridge_setup_start");
            var i = o("MAWBridge").getBridge();
            i.setHandlers("event", babelHelpers.extends({}, I, e));
            var l = o("MAWCrossWorkerPortal").getOrCreateCrossWorkerPortal(i, ["backend", "kt", "mps", "waapi", "ebsmapi"], T, {
                bridgeBatcherMaxTokens: Number.MAX_SAFE_INTEGER,
                portalCacheSize: r("justknobx")._("3092")
            });
            if (l.setPort(a), r("gkx")("3282")) {
                var s = o("WADevToolsBridge").getDevToolBridge(),
                    u = new MessageChannel,
                    c = o("WACrossWorkerPortal").attachPortal(s, ["backend"], T, r("pageID")),
                    d = o("WACrossWorkerPortal").attachPortal(s, ["devtool", "mawDbDevTool"], T, r("pageID"));
                o("WADevToolMessageChannel").onCreateNewChannel(function(e) {
                    c.setPort(e.port1)
                }), d.setPort(u.port1), n("cr:2691") == null || n("cr:2691").connectAddonPort(u.port2), l.addListener(function(e, t) {
                    return s.fireAndForget("devtool", "bridgeMessage", {
                        direction: t === "outgoing" ? "toWorker" : "toMain",
                        msg: e,
                        ts: Date.now()
                    }, !0)
                })
            }
            return o("MAWMIC").addPoint("bridge_setup_done"), o("MAWInit").MAWInit.logPoint("bridge_setup_end"), i
        };
    l.MEDIA_TYPE_TO_ATTACHMENT_TYPE = y, l.initBridge = D
}), 98)
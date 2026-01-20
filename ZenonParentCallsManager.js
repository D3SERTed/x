__d("ZenonParentCallsManager", ["BaseEventEmitter", "FBLogger", "JSResource", "JSResourceForInteraction", "LazyLoadInstance", "OverlayConfigManagerWithServerLayer", "Promise", "RTWebIncomingRingConfiguration", "ZenonActorHooks", "ZenonBrowsers", "ZenonCallLogger", "ZenonCallsModelTypes", "ZenonCollisionContext", "ZenonDGWSharedWorkerUtils", "ZenonDGWUtils", "ZenonDeviceId", "ZenonDismissReason", "ZenonMessageSenderChain", "ZenonMqttMWThriftMessageSender", "ZenonParentClientPerfQPLLogProcessor", "ZenonParentLSCallSummaryLogProcessor", "ZenonParentQPLLogProcessor", "ZenonParentSignalingClient", "ZenonSDKRateLimiter", "ZenonSignalingParentTransport", "promiseDone", "qex", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (s = r("JSResourceForInteraction"))("setE2eeIsMandatedForZenonLoggers").__setRef("ZenonParentCallsManager"),
        c = s("ZenonGraphQLMWThriftMessageSender").__setRef("ZenonParentCallsManager"),
        d = s("ZenonDGWMWThriftMessageSender").__setRef("ZenonParentCallsManager"),
        m = s("ZenonDGWStreamController").__setRef("ZenonParentCallsManager"),
        p = (function(t) {
            function a(a) {
                var i;
                i = t.call(this) || this, i.$ZenonParentCallsManager$p_4 = new Map, i.$ZenonParentCallsManager$p_5 = new Set, i.$ZenonParentCallsManager$p_6 = null, i.$ZenonParentCallsManager$p_8 = [], i.$ZenonParentCallsManager$p_10 = null, i.$ZenonParentCallsManager$p_11 = null, i.onInviteReceived = function(e, t, n) {
                    var a, l, s, u, c, d, m, p = n.getSignalingModel().getSignalingID();
                    n.setSignalingEventHandlers({
                        onDismissReceived: i.onDismissReceived
                    });
                    var _ = e.appMessages,
                        f = e.inviterID,
                        g = e.isE2eeMandated,
                        h = e.otherParticipants,
                        y = e.requestingVideo,
                        C = e.roomInfo,
                        b = e.serverInfoData;
                    g === !0 && i.$ZenonParentCallsManager$p_13(p);
                    var v = y && o("ZenonBrowsers").supportsVideoCalls(),
                        S = "multiway_incoming",
                        R = r("uuidv4")(),
                        L = i.$ZenonParentCallsManager$p_14({
                            callTrigger: S,
                            isCaller: !1,
                            isVideo: v,
                            localCallID: R,
                            peerID: f,
                            protocol: t,
                            signalingID: p
                        }, g != null ? g : !1);
                    L == null || L.log({
                        name: "inviteReceived",
                        serverInfoData: b
                    });
                    var E = o("RTWebIncomingRingConfiguration").isSupportedClient(),
                        k = E ? "OK" : "NOT_SUPPORTED";
                    r("promiseDone")(n.respondToInvite(k)), L == null || L.log({
                        name: "inviteResponded"
                    });
                    var I = {
                        thread: {
                            id: "0",
                            type: 2
                        },
                        type: "thread"
                    };
                    if (C.context != null && (((a = C.context) == null ? void 0 : a.groupThreadID) != null || ((l = C.context) == null ? void 0 : l.peerID) != null)) {
                        var T, D = (T = e.appMessages) == null ? void 0 : T.collision_context_payload,
                            x = null;
                        if (D != null) try {
                            x = JSON.parse(D).calling_tags
                        } catch (e) {}
                        var $ = g === !0 && x === 2;
                        if (C.context != null) {
                            var P;
                            I = {
                                thread: (P = o("ZenonCollisionContext").getThreadIDAndTypeFromCollisionContext(C.context, $)) != null ? P : {
                                    id: "0",
                                    type: 2
                                },
                                type: "thread"
                            }
                        }
                    } else((s = C.room) == null ? void 0 : s.linkHash) != null && ((u = C.room) == null ? void 0 : u.roomName) != null && (I = {
                        room: C.room,
                        type: "room"
                    });
                    var N = (c = e.actorID) != null ? c : o("ZenonActorHooks").ZenonActor.getID(),
                        M = {
                            mwThriftRingRequest: null
                        };
                    b != null && (M = i.$ZenonParentCallsManager$p_2.getRingRequestBySID(b));
                    var w = {
                        actorID: e.actorID,
                        context: I,
                        controllerParams: {
                            appMessages: _,
                            callContext: C.name,
                            configuration: t,
                            serverInfoData: (d = (m = C.context) == null ? void 0 : m.serverInfoData) != null ? d : null,
                            signalingID: p
                        },
                        inviterID: f,
                        isClientPermissableRing: E,
                        isE2eeMandated: g != null ? g : !1,
                        onAccept: function(o, a) {
                            var e = a.isPopupBlocked;
                            L == null || L.log({
                                name: "callAccepted",
                                trigger: S
                            }), r("promiseDone")(n.sendAnswerIntent()), i.$ZenonParentCallsManager$p_15(o, {
                                callTrigger: S,
                                isE2eeMandated: g != null ? g : !1,
                                isPopupBlocked: e,
                                isVideo: v,
                                peerID: f,
                                protocol: t,
                                signalingID: p
                            }, R)
                        },
                        onDecline: function(t, n) {
                            n === void 0 && (n = null), i.onDecline(p, L, t, n)
                        },
                        otherParticipants: h.includes(N) ? h : [N].concat(h),
                        receiverUserId: e.userID,
                        requestingVideo: v,
                        ringID: p,
                        ringRequest: M
                    };
                    i.emit("incomingRing", w)
                }, i.onDismissReceived = function(t, r) {
                    var a = o("ZenonDismissReason").dismissReasonToCancelReason(r),
                        l = {
                            reason: a,
                            ringID: t
                        };
                    i.emit("ringCancel", l);
                    var s = i.$ZenonParentCallsManager$p_4.get(t);
                    return s != null && (s.log({
                        name: "dismissRecv"
                    }), s.log({
                        endCallReason: r,
                        isRemoteEnded: !0,
                        name: "callEnded"
                    })), (e || (e = n("Promise"))).resolve()
                }, i.$ZenonParentCallsManager$p_7 = new(r("OverlayConfigManagerWithServerLayer")), i.$ZenonParentCallsManager$p_3 = a, i.$ZenonParentCallsManager$p_2 = new(r("ZenonSignalingParentTransport"))(window);
                var l = new(r("ZenonMessageSenderChain"))([]);
                return i.$ZenonParentCallsManager$p_9 = o("ZenonDeviceId").getZenonDeviceId(), o("ZenonDGWUtils").shouldUseDGW() && r("qex")._("4380") ? o("ZenonDGWSharedWorkerUtils").setupDGWSharedWorker("PARENT", l, function(e) {
                    i.$ZenonParentCallsManager$p_11 = e
                }) : o("ZenonDGWUtils").shouldUseDGW() && !r("qex")._("4380") ? (r("promiseDone")(m.load(), function(e) {
                    i.$ZenonParentCallsManager$p_10 = e.getControllerInstance(), e.getControllerInstance().setWindowContext("PARENT"), e.getControllerInstance().setStreamOptions({
                        deviceId: i.$ZenonParentCallsManager$p_9,
                        loggingId: r("uuidv4")(),
                        serviceId: "rpsignaling"
                    })
                }), r("promiseDone")(d.load(), function(e) {
                    return l.addMessageSender(new e)
                })) : (l.addMessageSender(new(r("ZenonMqttMWThriftMessageSender"))), r("promiseDone")(c.load(), function(e) {
                    if (a.relayEnvironment) {
                        var t = new e(a.relayEnvironment);
                        l.addMessageSender(t)
                    }
                })), i.$ZenonParentCallsManager$p_1 = new(r("LazyLoadInstance"))(r("JSResource")("ZenonSignalingClientManager").__setRef("ZenonParentCallsManager"), function(e) {
                    return new e(r("ZenonParentSignalingClient"), i.onInviteReceived, l)
                }), i.$ZenonParentCallsManager$p_6 = new(r("ZenonSDKRateLimiter")), i
            }
            babelHelpers.inheritsLoose(a, t);
            var i = a.prototype;
            return i.startOutgoingCallIntent = function(t, n) {
                if (this.$ZenonParentCallsManager$p_12("startOutgoingCallIntent")) {
                    var e = n.callTrigger,
                        o = n.isE2eeMandated,
                        a = n.isVideo,
                        i = n.peerID,
                        l = n.protocol,
                        s = n.signalingID;
                    o && this.$ZenonParentCallsManager$p_13(s);
                    var u = r("uuidv4")();
                    this.$ZenonParentCallsManager$p_14({
                        callTrigger: e,
                        isCaller: !0,
                        isVideo: a,
                        localCallID: u,
                        peerID: i,
                        protocol: l,
                        signalingID: s
                    }, o), this.$ZenonParentCallsManager$p_15(t, n, u)
                }
            }, i.$ZenonParentCallsManager$p_14 = function(t, n) {
                var e, o = t.callTrigger,
                    a = t.isCaller,
                    i = t.isVideo,
                    l = t.localCallID,
                    s = t.peerID,
                    u = t.protocol,
                    c = t.signalingID,
                    d = (e = this.$ZenonParentCallsManager$p_4.get(c)) != null ? e : null;
                if (o === "meetup_join") return d;
                if (d != null) return r("FBLogger")("rtc_www").mustfix("Call logger key collision in parentCallsManager for signalingID: %s, ", c), d;
                var m = new(r("ZenonCallLogger"))({
                    config: this.$ZenonParentCallsManager$p_7,
                    initLoggerInfo: {
                        callTrigger: o,
                        isCaller: a,
                        isVideo: i,
                        localCallID: l,
                        peerID: s,
                        protocol: u,
                        signalingID: c
                    },
                    isE2eeMandated: n,
                    processorConfigs: this.getLogProcessors(),
                    startFromNavigation: !0
                });
                return this.$ZenonParentCallsManager$p_4.set(c, m), this.$ZenonParentCallsManager$p_8.forEach(function(e) {
                    e.setLoggingEventHandler(function(e) {
                        return m.log(e)
                    })
                }), m
            }, i.getLogProcessors = function() {
                var e = [o("ZenonParentLSCallSummaryLogProcessor").ZenonParentLSCallSummaryLogProcessorConfig, o("ZenonParentQPLLogProcessor").ZenonParentQPLLogProcessorConfig, o("ZenonParentClientPerfQPLLogProcessor").ZenonParentClientPerfQPLLogProcessorConfig];
                return e
            }, i.$ZenonParentCallsManager$p_15 = function(t, n, a) {
                var e = n.isPopupBlocked,
                    i = n.signalingID;
                this.$ZenonParentCallsManager$p_2.localCallID = a, this.$ZenonParentCallsManager$p_2.verificationNonce = t, this.$ZenonParentCallsManager$p_5.add(i);
                var l = this.$ZenonParentCallsManager$p_4.get(i);
                l != null && l.log({
                    isPopupBlocked: e,
                    name: "popupOpened"
                }), o("ZenonDGWUtils").shouldUseDGW() ? (o("ZenonDeviceId").setZenonLocalStorageDeviceId(this.$ZenonParentCallsManager$p_9), r("qex")._("3661") && this.$ZenonParentCallsManager$p_10 && (r("promiseDone")(this.$ZenonParentCallsManager$p_10.restartStreamWithNewOptions({
                    deviceId: this.$ZenonParentCallsManager$p_9,
                    loggingId: r("uuidv4")(),
                    serviceId: "rpsignaling"
                })), this.$ZenonParentCallsManager$p_9 = r("uuidv4")())) : o("ZenonDeviceId").setZenonLocalStorageDeviceId(o("ZenonDeviceId").getZenonLocalStorageDeviceIdWithFallback())
            }, i.initListeners = function(t) {
                var e = this;
                this.$ZenonParentCallsManager$p_8 = t;
                for (var n of t) n.subscribe(function(t) {
                    return e.onMessageReceived(t)
                }, function(t, n) {
                    return e.$ZenonParentCallsManager$p_2.enqueueRawMWThriftMessage(t, n)
                })
            }, i.onMessageReceived = function(t) {
                var e = t.getHeader().signalingID;
                e != null && this.$ZenonParentCallsManager$p_5.has(e) || this.$ZenonParentCallsManager$p_1.get(function(e) {
                    e.receiveMessage(t)
                })
            }, i.onDecline = function(t, n, a, i) {
                i === void 0 && (i = null), this.$ZenonParentCallsManager$p_1.get(function(e) {
                    var l = e.getSignalingClient(t);
                    if (l) {
                        var s = o("ZenonDismissReason").endCallToDismissReason(a);
                        a !== "VersionUnsupported" && i !== o("ZenonCallsModelTypes").ZenonEndCallSubreason.CallsBlocked && r("promiseDone")(l.sendDismiss(s)), n == null || n.log({
                            endCallReason: s,
                            endCallSubreason: i == null ? null : i,
                            isRemoteEnded: !1,
                            name: "callEnded"
                        })
                    } else r("FBLogger")("rtc_www").mustfix("signaling client should be defined")
                })
            }, i.removeListeners = function(t) {
                for (var e of t) e.unsubscribe()
            }, i.$ZenonParentCallsManager$p_12 = function(t) {
                return this.$ZenonParentCallsManager$p_6 && !this.$ZenonParentCallsManager$p_6.take(t) ? (r("FBLogger")("rtc_www").warn("[ZP] Dropping %s invocation. This SDK method is being called too rapidly.", t), !1) : !0
            }, i.$ZenonParentCallsManager$p_13 = function(t) {
                r("promiseDone")(u.load(), function(e) {
                    return e(t)
                })
            }, a
        })(r("BaseEventEmitter"));
    l.default = p
}), 98)
__d("ZenonParentSignalingClient", ["FBLogger", "Promise", "ZenonDebugLogger", "ZenonSignalingTypes", "promiseDone", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
        function t(e, t, n, o) {
            var a = this;
            this.remoteSignalingID = null, this.$4 = "init", this.$6 = null, this.$7 = null, this.$8 = function() {}, this.$9 = function(e, t, n) {
                switch (r("ZenonDebugLogger").getInstance().logStateMachine("ParentSignalingClient", a.$4, "received " + e.eventName, a.$1.getSignalingID()), e.eventName) {
                    case "inviteRequest":
                        a.$11(e, t, n);
                        break;
                    case "remoteSdpRequest":
                        a.$12(e, t);
                        break;
                    case "terminateRequest":
                        a.$13(e, t, n);
                        break
                }
            }, this.$1 = e, this.$3 = n, this.$5 = o, this.$2 = t, t.setReceiver(this.$9), r("ZenonDebugLogger").getInstance().startQPL(r("qpl")._(64234815, "1094"), +e.getSignalingID())
        }
        var a = t.prototype;
        return a.setSignalingEventHandlers = function(t) {
            if (this.$6 != null) {
                r("FBLogger")("rtc_www").mustfix("setSignalingEventHandlers should only be called once, to avoid accidentally losing handlers.");
                return
            }
            this.$6 = t
        }, a.setLoggingEventHandler = function(t) {
            this.$8 = t
        }, a.setSecureDataMessageManager = function(t) {
            throw r("FBLogger")("rtc_www").mustfixThrow("setSecureDataMessageManager called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.getSignalingModel = function() {
            return this.$1
        }, a.processReceiveEvent = function(t, n, o) {
            throw r("FBLogger")("rtc_www").mustfixThrow("processReceiveEvent called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendDismiss = function(t) {
            this.$4 = "terminated";
            var e = {
                eventName: "terminateRequest",
                fromJoinResponse: !1,
                reason: t,
                shouldInformPeer: !0
            };
            return this.$10(e)
        }, a.receiveMessage = function(t) {
            this.$2.receiveMessage(t)
        }, a.isTerminated = function() {
            return this.$4 === "terminated"
        }, a.sendAnswerIntent = function() {
            if (this.$4 === "inviteAcknowledged") {
                this.$4 = "answered";
                var e = {
                    eventName: "answerIntentRequest"
                };
                return this.$10(e)
            } else throw r("FBLogger")("rtc_www").mustfixThrow("sendAnswerIntent called in unexpected state %s", this.$4)
        }, a.respondToInvite = function(t) {
            if (this.$4 === "inviteReceived") {
                if (this.$7 == null) throw r("FBLogger")("rtc_www").mustfixThrow("respondToInvite called without inviteMessageId being populated first");
                this.$4 = "inviteAcknowledged";
                var e = {
                    ackMessageId: this.$7,
                    eventName: "inviteResponse",
                    status: t
                };
                return this.$10(e)
            } else throw r("FBLogger")("rtc_www").mustfixThrow("respondToInvite called in unexpected state %s", this.$4)
        }, a.initiateClientRenegotiation = function(t) {
            throw r("FBLogger")("rtc_www").mustfixThrow("initiateClientRenegotiation called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendClientEvent = function(t) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendClientEvent called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendInvite = function(t, n, o) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendInvite called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendSdp = function(t, n) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendSdp called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendIceCandidate = function(t) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendIceCandidate called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendMediaUpdate = function(t) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendMediaUpdate called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendAddParticipantsMessage = function(t) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendAddParticipantsMessage called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendRemoveParticipantsRequest = function(t) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendRemoveParticipantsRequest called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendUsersApprovalRequest = function(t, n) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendUsersApprovalRequest called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendStateSyncUnsubscribe = function(t) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendStateSyncUnsubscribe called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendStateSyncUpdate = function(t, n) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendStateSyncUpdate called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendSubscriptionRequest = function(t) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendSubscriptionRequest called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendClientInfo = function(t) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendClientInfo called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.sendGenericDataMessage = function(t, n, o) {
            throw r("FBLogger")("rtc_www").mustfixThrow("sendGenericDataMessage called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.silentlyTerminate = function() {
            throw r("FBLogger")("rtc_www").mustfixThrow("terminate called on ZenonParentSignalingClient. Did you mean to use ZenonSignalingClient instead?")
        }, a.$10 = function(o) {
            var t = this;
            return r("ZenonDebugLogger").getInstance().logStateMachine("ParentSignalingClient", this.$4, "sending " + o.eventName, this.$1.getSignalingID()), new(e || (e = n("Promise")))(function(e, n) {
                return t.$3.sendEvent(o, e, n)
            })
        }, a.$11 = function(t, n, r) {
            this.$4 === "init" && (this.$4 = "inviteReceived", this.$7 = n, this.$5(t, r, this))
        }, a.$13 = function(t, n, o) {
            if (this.$4 !== "terminated") {
                this.$4 = "terminated";
                var e = {
                    ackMessageId: n,
                    eventName: "dismissResponse"
                };
                if (this.$3.sendEvent(e), this.$6 && this.$6.onDismissReceived) {
                    var a;
                    r("promiseDone")(this.$6.onDismissReceived(this.$1.getSignalingID(), t.reason, (a = t.subreason) != null ? a : null, t.detailedReasonFromMW))
                }
            }
        }, a.$12 = function(t, n) {
            var e = {
                ackMessageId: n,
                acknowledgedVersion: t.sdp.version,
                eventName: "remoteSdpResponse",
                negotiateType: t.negotiateType,
                statusCode: o("ZenonSignalingTypes").ZenonSignalingStatusCode.OK,
                type: t.sdp.type
            };
            this.$3.sendEvent(e)
        }, t
    })();
    l.default = s
}), 98)
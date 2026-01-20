__d("ZenonCallInviteModel", ["BaseEventEmitter", "FBLogger", "ZenonCallInviteModelTypes", "ZenonIncomingRingSDKTypes"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function(e) {
        function t(t) {
            var n;
            return n = e.call(this) || this, n.$ZenonCallInviteModel$p_2 = function(e) {
                if (r("FBLogger")("rtc_www").info("Received cancel for: ", e.ringID), n.__currentRequest && n.__currentRequest.model && n.__currentRequest.model.ringID === e.ringID) switch (e.reason) {
                    case o("ZenonIncomingRingSDKTypes").ZenonCancelReason.Hangup: {
                        var t, a = ((t = n.__currentRequest) == null || (t = t.model) == null ? void 0 : t.type) !== o("ZenonCallInviteModelTypes").CallInviteModelType.unsupported_browser;
                        n.__currentRequest.model = babelHelpers.extends({}, n.__currentRequest.model, {
                            type: "missed"
                        }), a && n.emit("callInvite", n.__currentRequest.model);
                        break
                    }
                    case o("ZenonIncomingRingSDKTypes").ZenonCancelReason.OtherDismiss:
                        n.dismiss();
                        break
                }
            }, n.$ZenonCallInviteModel$p_1 = function(e) {
                var t;
                r("FBLogger")("rtc_www").info("Receiving ring: ", e.ringID), ((t = n.__currentRequest) == null || (t = t.model) == null ? void 0 : t.type) !== "ringing" && (n.__currentRequest = {
                    model: {
                        actorID: e.actorID,
                        context: e.context,
                        controllerParams: e.controllerParams,
                        inviterID: e.inviterID,
                        isE2eeMandated: e.isE2eeMandated,
                        participants: e.otherParticipants,
                        receiverUserId: e.receiverUserId,
                        requestingVideo: e.requestingVideo,
                        ringID: e.ringID,
                        ringRequest: e.ringRequest,
                        type: e.isClientPermissableRing ? "ringing" : "unsupported_browser"
                    },
                    ringPayload: e
                }, n.emit("callInvite", n.__currentRequest.model), e.isClientPermissableRing || e.onDecline("VersionUnsupported"))
            }, n.__eventSource = t, n.__currentRequest = null, n
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.getCurrentInvite = function() {
            var e, t;
            return (e = (t = this.__currentRequest) == null ? void 0 : t.model) != null ? e : null
        }, n.startListening = function(t) {
            var e = t.callsBlocked;
            this.__currentRequest && this.dismiss(), this.stopListening(), e || (this.__eventSource.addListener("incomingRing", this.$ZenonCallInviteModel$p_1), this.__eventSource.addListener("ringCancel", this.$ZenonCallInviteModel$p_2))
        }, n.stopListening = function() {
            this.__eventSource.removeAllListeners("incomingRing"), this.__eventSource.removeAllListeners("ringCancel"), this.__currentRequest = null
        }, n.dismiss = function() {
            var e;
            r("FBLogger")("rtc_www").info("Dismissing ring: ", (e = this.__currentRequest) == null || (e = e.model) == null ? void 0 : e.ringID), this.__currentRequest = null, this.emit("callInvite", null)
        }, n.accept = function(t, n) {
            var e = this.__currentRequest;
            if (e) {
                var o, a;
                r("FBLogger")("rtc_www").info("Accepting ring: ", (o = e.model) == null ? void 0 : o.ringID), ((a = e.model) == null ? void 0 : a.type) === "ringing" && e.ringPayload.onAccept(t, n), this.dismiss()
            }
        }, n.decline = function(t, n) {
            t === void 0 && (t = "IgnoreCall");
            var e = this.__currentRequest;
            if (e) {
                var o;
                r("FBLogger")("rtc_www").info("Declining ring: ", (o = e.model) == null ? void 0 : o.ringID), e.ringPayload.onDecline(t, n), this.dismiss();
                return
            }
        }, t
    })(r("BaseEventEmitter"));
    l.default = e
}), 98)
__d("ZenonSignalingParentTransport", ["FBLogger", "MultiwaySharedTypes", "QuickPerformanceLogger", "RTWebIncomingRingConfiguration", "Random", "URI", "ZenonBrowsers", "ZenonE2eeMandatedStateManager", "ZenonIGMediaUtil", "ZenonProductConnectFunnel", "ZenonSignalingTransportTypes", "isFacebookishURI", "performanceNow", "shouldUseSFUMediaPath"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = 45e3,
        d = (function() {
            function t(e) {
                var t = this;
                this.verificationNonce = null, this.portToChild = null, this.$1 = null, this.$2 = null, this.localCallID = null, this.$3 = new Map, this.$4 = new Map, this.$5 = window, e != null && (this.$5 = e), o("RTWebIncomingRingConfiguration").isSupportedClient() && this.$5.addEventListener && this.$5.addEventListener("message", function(e) {
                    t.handleWindowMessageFromChild(e)
                }, !1)
            }
            var n = t.prototype;
            return n.handleWindowMessageFromChild = function(t) {
                var e = this;
                if (this.windowMessageValid(t) && t.data.type === o("ZenonSignalingTransportTypes").ChildTransportMessageType.CHILD_WINDOW_READY && this.hasPort(t)) {
                    var n, r = (n = t.data.roomID) != null ? n : null,
                        a = t.data.serverInfoData;
                    this.portToChild = t.ports[0];
                    var i = t.data.childNonce;
                    this.$2 = i, this.$5.clearTimeout(this.$1), this.$1 = this.$5.setTimeout(function() {
                        e.portToChild = null
                    }, c), this.verificationNonce = this.generateNonce(), this.startCallInChildWindow(r, a), this.sendQPLToChildWindow(), this.sendPCFToChildWindow(), this.sendLogIdentifiersToChildWindow(this.localCallID)
                }
            }, n.generateNonce = function() {
                return String(o("Random").random())
            }, n.hasPort = function(t) {
                return !!(t.ports != null && Array.isArray(t.ports) && t.ports[0] != null)
            }, n.getRingRequestBySID = function(t) {
                var e, n = m((e = this.$4.get(t)) != null ? e : null);
                return {
                    mwThriftRingRequest: n
                }
            }, n.startCallInChildWindow = function(t, n) {
                var e = null;
                if (n !== void 0) {
                    if (n != null) {
                        var r = this.getRingRequestBySID(n);
                        e = r.mwThriftRingRequest
                    }
                } else if (t != null) {
                    var a;
                    e = m((a = this.$3.get(t)) != null ? a : null)
                }
                var i = {
                    mwThriftRingRequest: e,
                    nonce: this.$2,
                    type: o("ZenonSignalingTransportTypes").ChildTransportMessageType.PARENT_INITIATED_CALL
                };
                this.sendMessageToChild(i)
            }, n.sendQPLToChildWindow = function() {
                var t = new Map;
                if ((e || (e = r("QuickPerformanceLogger"))).activeMarkers.forEach(function(e, n) {
                        (n === 398997251 || n === 41156610) && t.set(n, e)
                    }), t.size > 0) {
                    var n = {
                        markers: t,
                        nonce: this.$2,
                        type: o("ZenonSignalingTransportTypes").ChildTransportMessageType.PARENT_QPL_MARKER,
                        version: 2
                    };
                    this.sendMessageToChild(n), t.forEach(function(t) {
                        for (var n of t) {
                            var o = n[0],
                                a = n[1];
                            (e || (e = r("QuickPerformanceLogger"))).markerDrop(a.event, o)
                        }
                    })
                }
            }, n.sendPCFToChildWindow = function() {
                var e = Math.trunc((s || (s = r("performanceNow")))()),
                    t = r("ZenonProductConnectFunnel").getPreJoinTimings(),
                    n = t.acceptedTs,
                    a = t.ringingTs,
                    i = t.triggeredTs,
                    l = {
                        acceptedTs: n != null ? n - e : null,
                        nonce: this.$2,
                        ringingTs: a != null ? a - e : null,
                        triggeredTs: i != null ? i - e : null,
                        type: o("ZenonSignalingTransportTypes").ChildTransportMessageType.PARENT_PCF_TIMINGS
                    };
                this.sendMessageToChild(l), r("ZenonProductConnectFunnel").clearPreJoinTimings()
            }, n.sendLogIdentifiersToChildWindow = function(t) {
                var e = {
                    localCallID: t,
                    nonce: this.$2,
                    type: o("ZenonSignalingTransportTypes").ChildTransportMessageType.PARENT_LOG_IDENTIFIERS
                };
                this.sendMessageToChild(e)
            }, n.windowMessageValid = function(t) {
                return !!(t.origin === this.$5.location.origin || r("isFacebookishURI")(new(u || (u = r("URI")))(t.origin)) && r("isFacebookishURI")(new(u || (u = r("URI")))(this.$5.location.origin))) && this.postMessageValid(t)
            }, n.postMessageValid = function(t) {
                var e;
                return this.verificationNonce !== null && (t == null || (e = t.data) == null ? void 0 : e.nonce) === this.verificationNonce
            }, n.sendMessageToChild = function(t) {
                this.portToChild != null ? this.portToChild.postMessage(t) : r("FBLogger")("rtc_www").mustfix("The child window port should be available")
            }, n.enqueueRawMWThriftMessage = function(t, n) {
                var e = t.messageBody,
                    r = t.messageHeader,
                    o = e.ringRequest;
                if (o) {
                    var a = r.conferenceName,
                        i = r.serverInfoData;
                    a != null && this.$3.set(a, {
                        parsedMessage: n,
                        rawMessage: t
                    }), i != null && this.$4.set(i, {
                        parsedMessage: n,
                        rawMessage: t
                    })
                }
            }, n.testGetChildNonce = function() {
                return this.$2
            }, t
        })();

    function m(e) {
        var t, n, a, i;
        if (e == null) return null;
        var l = e.parsedMessage,
            s = e.rawMessage;
        if (l == null) return null;
        var u = _(l);
        if ((u == null ? void 0 : u.eventName) !== "inviteRequest") return null;
        var c = (t = (n = s.messageBody.ringRequest) == null ? void 0 : n.isLegacyCall) != null ? t : !1,
            d = ((a = s.messageBody.ringRequest) == null || (a = a.e2eeEnforcement) == null ? void 0 : a.mode) === o("MultiwaySharedTypes").E2eeMode.E2EE_MANDATED;
        return r("ZenonE2eeMandatedStateManager").processE2eeMandatedStateFromProductAndRing(d, (i = s.messageBody.ringRequest) == null || (i = i.e2eeEnforcement) == null ? void 0 : i.infraMandatedExpStatus), f(c) ? s : g(s)
    }

    function p(e) {
        return o("ZenonBrowsers").isFirefox() || r("shouldUseSFUMediaPath")(e) || r("ZenonIGMediaUtil").shouldUseSFUOnly()
    }

    function _(e) {
        var t = e.getEvents().find(function(e) {
            return e.eventName === "inviteRequest"
        });
        return t
    }

    function f(e) {
        return e || !p(!1)
    }

    function g(e) {
        var t;
        return (t = e.messageBody.ringRequest) == null || delete t.offer, e
    }
    l.default = d
}), 98)
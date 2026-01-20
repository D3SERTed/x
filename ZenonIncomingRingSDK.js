__d("ZenonIncomingRingSDK", ["BaseEventEmitter", "RTWebIncomingRingConfiguration", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("ZenonParentCallsManager").__setRef("ZenonIncomingRingSDK"),
        s = [1, 2, 15, 16],
        u = (function(t) {
            function n() {
                for (var e, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return e = t.call.apply(t, [this].concat(r)) || this, e.$ZenonIncomingRingSDK$p_1 = [], e.$ZenonIncomingRingSDK$p_2 = [], babelHelpers.assertThisInitialized(e) || babelHelpers.assertThisInitialized(e)
            }
            babelHelpers.inheritsLoose(n, t);
            var r = n.prototype;
            return r.init = function(n) {
                var t = this;
                this.$ZenonIncomingRingSDK$p_3 = n, e.onReady(function(e) {
                    t.callsManager == null && (t.callsManager = new e(n));
                    var r = t.callsManager;
                    for (r.addListener("unsupportedRing", function(e) {
                            return t.emit("unsupportedRing", e)
                        }), r.addListener("incomingRing", function(e) {
                            var n;
                            e.actorID != null && !((n = t.$ZenonIncomingRingSDK$p_3) != null && n.enableIncomingActorCalls) || t.emit("incomingRing", e)
                        }), r.addListener("ringCancel", function(e) {
                            return t.emit("ringCancel", e)
                        }), r.initListeners(t.$ZenonIncomingRingSDK$p_1); t.$ZenonIncomingRingSDK$p_2.length > 0;) {
                        var o = t.$ZenonIncomingRingSDK$p_2.shift();
                        o != null && r.startOutgoingCallIntent(o.nonce, o.callParams)
                    }
                })
            }, r.initListeners = function(t) {
                var e = this.callsManager;
                if (e != null) e.initListeners(t);
                else {
                    var n;
                    (n = this.$ZenonIncomingRingSDK$p_1).push.apply(n, t)
                }
            }, r.removeListeners = function(t) {
                var e = this;
                if (this.callsManager != null) this.callsManager.removeListeners(t);
                else {
                    var n = function(n) {
                        e.$ZenonIncomingRingSDK$p_1 = e.$ZenonIncomingRingSDK$p_1.filter(function(e) {
                            return e !== n
                        })
                    };
                    for (var r of t) n(r)
                }
            }, r.isCallSupported = function(t) {
                switch (t.type) {
                    case "thread":
                        if (this.$ZenonIncomingRingSDK$p_3 && s.includes(t.threadType)) {
                            var e;
                            return (e = o("RTWebIncomingRingConfiguration").isSupportedClient()) != null ? e : !1
                        }
                        break;
                    default:
                        return !1
                }
                return !1
            }, r.startCallIntent = function(t, n) {
                this.callsManager ? this.callsManager.startOutgoingCallIntent(t, n) : this.$ZenonIncomingRingSDK$p_2.push({
                    callParams: n,
                    nonce: t
                })
            }, n
        })(r("BaseEventEmitter"));
    l.default = u
}), 98)
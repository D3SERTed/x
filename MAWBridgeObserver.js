__d("MAWBridgeObserver", ["FBLogger", "MAWWaitForBackendSetup", "MAWWorkerReboot", "promiseDone", "qex", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("qpl")._(1056840252, "808"),
        s = 5,
        u = [],
        c = !1,
        d, m = function() {
            u = []
        },
        p = function(t) {
            if (h()) {
                if (o("MAWWaitForBackendSetup").isBackendSetupInProgress()) {
                    m();
                    return
                }
                if (g().length >= s && !o("MAWWaitForBackendSetup").isBackendSetupInProgress()) {
                    r("FBLogger")("messenger_web").info("Minimum threshold of unacked messages reached: %s. Unacked messages: %s", s, JSON.stringify(g()));
                    var e = r("qex")._("440"),
                        n = r("qex")._("468") || s;
                    e === !0 && g().length >= n ? (r("FBLogger")("messenger_web").info("QE threshold of unacked messages reached: %s. Unacked messages: %s", s, JSON.stringify(g())), m(), r("promiseDone")(_())) : (r("FBLogger")("messenger_web").info("Bridge recovery attempt skipped. Reason for skipped: maw_bridge_recovery_v2_enabled: %s, maw_bridge_recovery_threshold: %s", e, n), u.push(t))
                } else u.push(t)
            }
        },
        _ = function() {
            return r("FBLogger")("messenger_web").info("Starting bridge recovery attempt."), o("MAWWorkerReboot").rebootWorker(d.vaultMaterials, d.onWorkerConnect, d.onConnectToExistingWorker, d.onTerminateWorker, "bridge_recovery", d.updateWorkerState).then(function() {
                r("FBLogger")("messenger_web").info("Bridge recovery attempt successful. Worker has restarted.")
            }, function(e) {
                throw r("FBLogger")("messenger_web").info("Bridge recovery attempt failed. Worker has failed to restart. Error: %s", e.message), e
            })
        },
        f = function(t) {
            c = !0, d = t
        },
        g = function() {
            return u
        },
        h = function() {
            return c
        },
        y = function() {
            return d
        };
    l.BAD_STATE_RECOVERY_QPL = e, l.MIN_UNACKED_EVENTS_THRESHOLD = s, l.resetUnackedMessages = m, l.notifyUnackedEvent = p, l.attemptRecovery = _, l.initUnackedMessagesObserver = f, l.getUnackedMessages = g, l.getIsObserverActive = h, l.getProps = y
}), 98)
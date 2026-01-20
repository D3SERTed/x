__d("MAWWorkerReboot", ["EBIsEbEnabled", "FBLogger", "MAWBridgeObserver", "MAWSetupWorker", "MAWWaitForBackendSetup", "ODS", "Promise", "QPLUserFlow", "asyncToGeneratorRuntime", "getErrorSafe", "gkx", "pageID", "shouldUseMAWSharedWorker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(e) {
        (s || (s = o("ODS"))).bumpEntityKey(3185, "armadillo_shared_worker_reboot", "shared_worker_reboot_" + e)
    }
    var c = o("shouldUseMAWSharedWorker").shouldUseMAWSharedWorker(),
        d = function(t) {
            switch (t) {
                case "bridge_recovery":
                    return "bridgeRecovery";
                case "backend_setup_failure":
                    return "backendSetupFailure"
            }
        };

    function m(t, a, i, l, s, m) {
        r("QPLUserFlow").start(o("MAWBridgeObserver").BAD_STATE_RECOVERY_QPL, {
            annotations: {
                bool: {
                    isSharedWorker: c
                },
                string: {
                    trigger: s,
                    workerInitPageID: r("pageID")
                }
            }
        }), r("FBLogger")("messenger_web").info("Rebooting worker started."), u("start"), o("MAWWaitForBackendSetup").resetBackendSetup();
        var p = d(s);
        return r("QPLUserFlow").addPoint(o("MAWBridgeObserver").BAD_STATE_RECOVERY_QPL, "terminate_worker_start"), new(e || (e = n("Promise")))(function(e, s) {
            return o("MAWSetupWorker").terminateWorker(p).then(n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                r("QPLUserFlow").addPoint(o("MAWBridgeObserver").BAD_STATE_RECOVERY_QPL, "terminate_worker_end"), r("FBLogger")("messenger_web").info("Reboot process killed existing worker successfully.");
                var n;
                if (r("gkx")("1458")) try {
                    n = yield o("EBIsEbEnabled").isEBEnabled()
                } catch (e) {
                    r("FBLogger")("wmi_eb").mustfix("Failed to get EB state during worker reboot: %s", r("getErrorSafe")(e).message), n = void 0
                } else n = void 0;
                return o("MAWSetupWorker").getOrSetupWorker(t, a, i, l, p, m, n).then(function(t) {
                    r("FBLogger")("messenger_web").info("Rebooting worker success. Reason for reboot: %s", p), u("success"), r("QPLUserFlow").endSuccess(o("MAWBridgeObserver").BAD_STATE_RECOVERY_QPL), a(t), e()
                })
            })).catch(function(e) {
                r("FBLogger")("messenger_web").info("Rebooting worker failed. Error message: %s", e.message), u("fail"), r("QPLUserFlow").endFailure(o("MAWBridgeObserver").BAD_STATE_RECOVERY_QPL, e.message), o("MAWWaitForBackendSetup").rejectBackendSetup(e), s(e)
            })
        })
    }
    l.rebootWorker = m
}), 98)
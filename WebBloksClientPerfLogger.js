__d("WebBloksClientPerfLogger", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = !0;

    function l(t, n) {
        var r = window.WebBloksClientLogger;
        !e || r == null || r.logEvent == null || r.logEvent(t, n)
    }

    function s() {
        var t, n = (t = window.WebBloksPreHydrationInteractionsRecorder) == null ? void 0 : t.concludeEventRecording();
        n && n.clicksCount > 0 && l("SSR_PRE_HYDRATION_INTERACTION_COUNT", n), e = !1
    }
    var u = {
        log: l,
        destroy: s
    };
    i.default = u
}), 66)
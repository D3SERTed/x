__d("usePolarisClickEventAuditLogger", ["InstagramWebAdEventsAuditFalcoEvent", "PolarisTrackingNodesContext", "react", "react-compiler-runtime", "usePolarisALTrackingData"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useContext;

    function d() {
        var e, t = o("react-compiler-runtime").c(3),
            n = c(r("PolarisTrackingNodesContext")),
            a = r("usePolarisALTrackingData")(),
            i = (e = a[0]) == null ? void 0 : e.tracking_token,
            l;
        return t[0] !== n || t[1] !== i ? (l = function(t, o, a) {
            var e = {
                client_timestamp: String(Date.now()),
                client_token: i,
                event: "al_click_trigger",
                event_trace_id: o,
                gesture_type: a,
                logging_mode: "normal_log",
                tracking_nodes: n,
                uri: t
            };
            r("InstagramWebAdEventsAuditFalcoEvent").log(function() {
                return e
            })
        }, t[0] = n, t[1] = i, t[2] = l) : l = t[2], l
    }
    l.default = d
}), 98)
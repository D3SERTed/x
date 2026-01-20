__d("MWLogSendToSentFailedError", ["FBLogger", "QuickPerformanceLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, n, o, a, i) {
        var l, s, u, c, d, m, p, _, f = t.qplEventType,
            g = t.qplInstanceKey,
            h = (e || (e = r("QuickPerformanceLogger"))).getMarker(f, g),
            y = h == null || (l = h.annotations) == null || (l = l.bool) == null ? void 0 : l.is_secure;
        r("FBLogger")("messenger_web_messaging", "send_to_sent_failed").blameToPreviousFrame().blameToPreviousFrame().warn("send_to_sent failed with reason: %s. Caught error message: %s. Additional description: %s. Secure? %s. Error Code: %s. Application Error: %s.", n, (s = o == null ? void 0 : o.message) != null ? s : "", (u = (c = h == null || (d = h.annotations) == null || (d = d.string) == null ? void 0 : d.error_description) != null ? c : h == null || (m = h.annotations) == null || (m = m.string) == null ? void 0 : m.errorType) != null ? u : "", y === !0 ? "secure" : y === !1 ? "open" : "unknown", (p = a == null ? void 0 : a.toString()) != null ? p : "", (_ = i == null ? void 0 : i.toString()) != null ? _ : "")
    }
    l.default = s
}), 98)
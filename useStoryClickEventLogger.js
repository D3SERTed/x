__d("useStoryClickEventLogger", ["CometFeedClickEventsLoggerContext", "CometFeedLoggingExtraFieldsContext", "CometTrackingCodeContext", "CometTrackingNodesContext", "getAbsoluteUrl", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useContext;

    function d() {
        var e = c(r("CometFeedClickEventsLoggerContext")),
            t = c(r("CometTrackingNodesContext")),
            n = c(r("CometTrackingCodeContext")),
            o = n.encrypted_tracking[0],
            a = c(r("CometFeedLoggingExtraFieldsContext"));
        return u(function(n, i, l, s) {
            var u = r("getAbsoluteUrl")(l);
            e(n, t, o, i, u, a, s)
        }, [e, t, o, a])
    }
    l.default = d
}), 98)
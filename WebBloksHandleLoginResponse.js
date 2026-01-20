__d("WebBloksHandleLoginResponse", ["CAAWebBloksQPLUtils", "CAAWebBloksUrlUtils", "CAAWebLoggingUtils", "InstagramUserAgent", "WebBloksScriptDebuggingUtils", "WebBloksURLUtils", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = o("CAAWebBloksUrlUtils").addAppDeeplinkBlockingQueryParam("/"),
        s = o("CAAWebBloksUrlUtils").addAutoLoginQueryParam("/");

    function u(t, n) {
        if (t == null || t === "") return n ? s : e;
        try {
            var r = new URL(t, window.location.href);
            return r.hash = "", n ? o("CAAWebBloksUrlUtils").addAutoLoginQueryParam(r.toString()) : o("CAAWebBloksUrlUtils").addAppDeeplinkBlockingQueryParam(r.toString())
        } catch (t) {
            return n ? s : e
        }
    }

    function c(e, t, n) {
        var a = JSON.parse(t.get("success_response")),
            i = t.get("login_type"),
            l = t.get("login_source");
        if (n != null) try {
            e.execute(n, []), o("CAAWebBloksQPLUtils").getQPLMarkerEndLoginTTISuccess(i != null ? i : "Unknown", l != null ? l : "Unknown")
        } catch (t) {
            o("WebBloksScriptDebuggingUtils").logScriptError(e.bloksContext.objectSet, t, n, e), o("CAAWebBloksQPLUtils").getQPLMarkerEndLoginTTIFail(i != null ? i : "Unknown", l != null ? l : "Unknown", "generic_error_dialog")
        }
        var s = r("InstagramUserAgent").is_mobile;
        if (s && a.error_message === "checkpoint_required" && o("CAAWebLoggingUtils").logmWebCheckpointedEvent(l != null ? l : ""), l !== "Registration") {
            var c = l === "AutoLogin";
            s && r("gkx")("8251") ? window.setTimeout(function() {
                return o("WebBloksURLUtils").openURL(u(a.redirect_uri, c))
            }, 500) : o("WebBloksURLUtils").openURL(u(a.redirect_uri, c))
        }
    }
    l.default = c
}), 98)
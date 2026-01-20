__d("PolarisFalcoErrorEventUtils", ["InstagramWebPushInfo", "polarisReferrerFormatter"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t;
        return {
            error_message: e.message,
            error_stack: (t = o("polarisReferrerFormatter").sanitizeErrorStack(e.stack)) != null ? t : "",
            frontend_env: r("InstagramWebPushInfo").frontend_env
        }
    }
    l.getErrorLoggerData = e
}), 98)
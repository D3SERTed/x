__d("polarisBuildIntent", ["isStringNullOrEmpty", "polarisAppendDeeplinkQueryParams"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return "intent://instagram.com" + r("polarisAppendDeeplinkQueryParams")(e) + "#Intent;package=com.instagram.android;action=android.intent.action.VIEW;scheme=https;" + (r("isStringNullOrEmpty")(t) ? "" : "S.browser_fallback_url=" + encodeURIComponent(t) + ";") + "end"
    }

    function s(e, t) {
        return "intent://instagram.com" + r("polarisAppendDeeplinkQueryParams")(e) + "#Intent;package=com.instagram.lite;action=android.intent.action.VIEW;scheme=https;" + (r("isStringNullOrEmpty")(t) ? "" : "S.browser_fallback_url=" + encodeURIComponent(t) + ";") + "end"
    }
    l.buildAndroidIntent = e, l.buildAndroidIGLiteCarbonIntent = s
}), 98)
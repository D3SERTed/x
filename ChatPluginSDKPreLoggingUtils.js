__d("ChatPluginSDKPreLoggingUtils", ["CORSRequest", "UrlMap", "performanceAbsoluteNow"], function(e, t, n, r, o, a, i) {
    "use strict";

    function e(e, t, o, a) {
        var i;
        a === void 0 && (a = !0);
        var l = n("performanceAbsoluteNow")();
        e = e ? r("UrlMap").resolve("social_plugin") + "/customer_chat/SDK/" : r("UrlMap").resolve("www") + "/plugins/customer_chat/SDK/", i = (i = o.request_time) != null ? i : void 0;
        var s = 0;
        typeof i == "number" && a && (s = l - i), o.request_time = l, n("CORSRequest").execute(e, "get", d.extends({}, o, {
            event_name: t,
            loading_time: s
        }), function() {
            return null
        })
    }
    i.preLogging = e
}, 98)
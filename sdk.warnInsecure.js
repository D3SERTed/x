__d("sdk.warnInsecure", ["Log", "sdk.Runtime", "sdk.Scribe", "sdk.feature"], function(s, t, n, r, o, a, i) {
    "use strict";
    var e = n("sdk.feature")("https_only_learn_more", ""),
        l = {};

    function s(t) {
        return window.location.protocol !== "https:" && (r("Log").log("error", -1, "The method FB.%s can no longer be called from http pages. %s", t, e), n("sdk.feature")("https_only_scribe_logging", !0) && !Object.prototype.hasOwnProperty.call(l, t) && (r("sdk.Scribe").log("jssdk_error", {
            appId: n("sdk.Runtime").getClientID(),
            error: "HttpsOnly",
            extra: {
                message: t
            }
        }), l[t] = !0)), !0
    }
    i.default = s
}, 98)
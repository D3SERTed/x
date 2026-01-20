__d("sdk.api-public", ["ApiClient", "FB", "sdk.Runtime", "sdk.Scribe", "sdk.api", "sdk.feature"], function(s, t, n, r, o, a, i) {
    var e = n("sdk.feature")("should_log_response_error", !1),
        l;

    function s() {
        n("sdk.Runtime").subscribe("ClientID.change", function(e) {
            return n("ApiClient").setClientID(e)
        }), n("sdk.Runtime").subscribe("AccessToken.change", function(e) {
            l = e, n("ApiClient").setAccessToken(e)
        }), n("ApiClient").setDefaultParams({
            sdk: "joey"
        }), n("ApiClient").subscribe("request.complete", function(e, t, r, o) {
            e = !1, o && typeof o == "object" && (o.error ? (o.error == "invalid_token" || o.error.type == "OAuthException" && o.error.code == 190) && (e = !0) : o.error_code && o.error_code == "190" && (e = !0)), e && l === n("sdk.Runtime").getAccessToken() && n("sdk.Runtime").setAccessToken(null)
        }), n("ApiClient").subscribe("request.complete", function(e, t, r, o) {
            (e == "/me/permissions" && t === "delete" || e == "/restserver.php" && r.method == "Auth.revokeAuthorization") && o === !0 && n("sdk.Runtime").setAccessToken(null)
        }), n("ApiClient").subscribe("request.error", function(t, o, a, i) {
            e && i.error.type === "http" && r("sdk.Scribe").log("jssdk_error", {
                appId: n("sdk.Runtime").getClientID(),
                error: "transport",
                extra: {
                    name: "transport",
                    message: c("JSON", "stringify", !1, i.error) + " from " + t + " , " + o
                }
            })
        }), n("FB").provide("", {
            api: n("sdk.api")
        })
    }
    t = {
        init: s
    }, o = t, i.default = o
}, 98)
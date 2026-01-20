__d("sdk.ui", ["Assert", "Log", "sdk.Impressions", "sdk.PlatformVersioning", "sdk.Runtime", "sdk.UIServer", "sdk.feature"], function(e, t, n, r, o, a, i) {
    function e(e, t) {
        if (n("Assert").isObject(e), n("Assert").maybeFunction(t), n("sdk.Runtime").getIsVersioned() && (r("sdk.PlatformVersioning").assertVersionIsSet(), e.version ? r("sdk.PlatformVersioning").assertValidVersion(e.version) : e.version = n("sdk.Runtime").getVersion()), e = d.extends({}, e), !e.method) return r("Log").error('"method" is a required parameter for FB.ui().'), null;
        e.method == "pay.prompt" && (e.method = "pay");
        var o = e.method;
        if (e.redirect_uri && (r("Log").warn("When using FB.ui, you should not specify a redirect_uri."), delete e.redirect_uri), e.fallback_redirect_uri || (e.fallback_redirect_uri = document.location.href), n("sdk.UIServer").isOAuth(o) && (e.display == "iframe" || e.display == "dialog") && (e.display = n("sdk.UIServer").checkOauthDisplay(e)), e.display === "native" && o !== "send") return r("Log").error('display type "native" not supported'), null;
        var a = n("sdk.feature")("e2e_tracking", !0);
        if (a && (e.e2e = {}), e = n("sdk.UIServer").prepareCall(e, t || function() {}), !e) return null;
        var i = e.params.display;
        return i === "dialog" ? i = "iframe" : i === "none" && (i = "hidden"), t = n("sdk.UIServer")[i], t ? (a && e.dialog.subscribe("e2e:end", function(e) {
            e.method = o, e.display = i, r("Log").debug("e2e: %s", c("JSON", "stringify", !1, e)), r("sdk.Impressions").log(114, {
                payload: e
            })
        }), t(e), e.dialog) : (r("Log").error('"display" must be one of "popup", "dialog", "iframe", "touch", "async", "hidden", or "none"'), null)
    }
    i.default = e
}, 98)
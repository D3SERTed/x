__d("sdk.init", ["Log", "ManagedError", "sdk.Cookie", "sdk.Event", "sdk.MBasicInitializer", "sdk.PlatformVersioning", "sdk.Runtime", "sdk.UA", "sdk.URI"], function(l, t, n, r, o, a, i) {
    function e(e) {
        var t = typeof e == "number" && e > 0 || typeof e == "string" && /^[0-9a-f]{21,}$|^[0-9]{1,21}$/.test(e);
        return t ? e.toString() : (r("Log").warn("Invalid App Id: Must be a number or numeric string representing the application id."), null)
    }

    function l(t) {
        if (n("sdk.Runtime").getInitialized() && r("Log").warn("FB.init has already been called - this could indicate a problem"), n("sdk.Runtime").getIsVersioned()) {
            if (Object.prototype.toString.call(t) !== "[object Object]") throw new(n("ManagedError"))("Invalid argument");
            if (t.authResponse) throw new(n("ManagedError"))("Setting authResponse is not supported");
            t.version || (t.version = new(n("sdk.URI"))(location.href).getQueryData().sdk_version), r("sdk.PlatformVersioning").assertValidVersion(t.version), n("sdk.Runtime").setVersion(t.version)
        } else /number|string/.test(typeof t) && (r("Log").warn("FB.init called with invalid parameters"), t = {
            apiKey: t
        }), t.status == null && (t.legacyStatusInit = !0), t = d.extends({
            status: !0
        }, t || {});
        var o = e(t.appId || t.apiKey);
        o !== null && n("sdk.Runtime").setClientID(o), "scope" in t && n("sdk.Runtime").setScope(t.scope), t.cookie && (n("sdk.Runtime").setUseCookie(!0), typeof t.cookie == "string" && r("sdk.Cookie").setDomain(t.cookie)), (t.localStorage === !1 || t.localStorage === "false") && n("sdk.Runtime").setUseLocalStorage(!1), t.kidDirectedSite && n("sdk.Runtime").setKidDirectedSite(!0), t.useFamilyLogin && n("sdk.Runtime").setShouldLoadFamilyLogin(!0), (t.autoLogAppEvents === "1" || t.autoLogAppEvents === "true") && (t.autoLogAppEvents = !0), t.ab && n("sdk.Runtime").setSDKAB(t.ab), n("sdk.Runtime").setInitialized(!0), n("sdk.UA").mBasic() && r("sdk.MBasicInitializer").init(), r("sdk.Event").fire("init:post", t)
    }
    i.default = l
}, 98)
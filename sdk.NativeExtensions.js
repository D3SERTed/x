__d("sdk.NativeExtensions", ["DOMEventListener", "Log", "sdk.UA"], function(s, t, n, r, o, a, i) {
    var e = "fbNativeExtensionsReady";

    function l() {
        return window._FBSdkExtensions && window._FBSdkExtensions.jsonRPC && window._FBSdkExtensions.initializeCallbackHandler && window._FBSdkExtensions.supportsDialog ? window._FBSdkExtensions : null
    }

    function s(t) {
        if (!n("sdk.UA").facebookInAppBrowser()) {
            r("Log").error("FB.NativeExtensions.onReady only works when the page is rendered in a WebView of the native Facebook app.");
            return
        }
        var o = l();
        if (o) {
            t(o);
            return
        }
        var a = !1;
        o = function n() {
            var o = l();
            a || !o || (a = !0, t(o), r("DOMEventListener").remove(window, e, n))
        }, r("DOMEventListener").add(window, e, o)
    }
    i.onReady = s
}, 98)
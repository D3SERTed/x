__d("sdk.Native", ["Log", "sdk.UA"], function(e, t, n, r, o, a, i) {
    var l = "fbNativeReady";
    e = {
        onready: function(t) {
            if (!n("sdk.UA").nativeApp()) {
                r("Log").error("FB.Native.onready only works when the page is rendered in a WebView of the native Facebook app. Test if this is the case calling FB.UA.nativeApp()");
                return
            }
            if (window.__fbNative && !this.nativeReady && c("Object", "assign", !1, this, window.__fbNative), this.nativeReady) t();
            else {
                var e = function e() {
                    window.removeEventListener(l, e), this.onready(t)
                };
                window.addEventListener(l, e, !1)
            }
        }
    }, t = e, i.default = t
}, 98)
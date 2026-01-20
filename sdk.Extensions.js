__d("sdk.Extensions", ["JSONRPC", "Queue", "sdk.NativeExtensions", "sdk.UA"], function(d, t, n, r, o, a, i) {
    "use strict";
    var e = new(n("Queue")),
        l = new(n("JSONRPC"))(function(t) {
            e.enqueue(t)
        }),
        s = new(n("Queue"));
    s.start(function(e) {
        l.read(e)
    });
    var u = null;
    n("sdk.UA").facebookInAppBrowser() && r("sdk.NativeExtensions").onReady(function(t) {
        u = t, window._FBBrowserCallbackHandler = function(e) {
            s.enqueue(c("JSON", "stringify", !1, e))
        }, t.initializeCallbackHandler(c("JSON", "stringify", !1, {
            name: "_FBBrowserCallbackHandler"
        })), e.start(function(e) {
            t.jsonRPC(e)
        })
    }), t = l.local, o = l.remote, a = c(l.stub, "bind", !0, l);

    function d(e) {
        return !!u && u.supportsDialog(e)
    }
    i.local = t, i.remote = o, i.stub = a, i.supportsDialog = d
}, 98)
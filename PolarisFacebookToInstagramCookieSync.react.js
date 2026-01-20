__d("PolarisFacebookToInstagramCookieSync.react", ["FBLogger", "InstagramODS", "PolarisFacebookCookieSyncConstants", "SecureMessageListener", "SecurePostMessage", "XAsyncRequest", "XPolarisFacebookSyncController", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect;

    function u(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.frameRef,
            a = e.onCleanUp,
            i, l;
        return t[0] !== n || t[1] !== a ? (i = function() {
            var e = function() {
                    r("InstagramODS").incr("web.cookie_sync.oo_cookie.start_fb_sync");
                    var e = n.current;
                    (e == null ? void 0 : e.contentWindow) != null && o("SecurePostMessage").sendMessageToSpecificOrigin(e.contentWindow, {
                        eventName: o("PolarisFacebookCookieSyncConstants").IFRAME_MESSAGES.ig_sync
                    }, o("PolarisFacebookCookieSyncConstants").IFRAME_ORIGIN)
                },
                t = function(n) {
                    if (n.origin === o("PolarisFacebookCookieSyncConstants").IFRAME_ORIGIN) {
                        var t = n.data.eventName;
                        e: switch (t) {
                            case o("PolarisFacebookCookieSyncConstants").IFRAME_MESSAGES.ready: {
                                e();
                                break e
                            }
                            case o("PolarisFacebookCookieSyncConstants").IFRAME_MESSAGES.ig_sync_success: {
                                var i;
                                r("InstagramODS").incr("web.cookie_sync.oo_cookie.retrieve_success");
                                var l = r("XPolarisFacebookSyncController").getURIBuilder().getURI();
                                new(r("XAsyncRequest"))().setURI(l).setMethod("POST").setData({
                                    encrypted_data: (i = n.data.data) == null ? void 0 : i.data
                                }).setHandler(d).setErrorHandler(c).send(), a();
                                break e
                            }
                            case o("PolarisFacebookCookieSyncConstants").IFRAME_MESSAGES.ig_sync_error: {
                                var s;
                                r("InstagramODS").incr("web.cookie_sync.oo_cookie.retrieve_error");
                                var u = (s = n.data.errorDescription) != null ? s : "Exception thrown when syncing cookie to sync ig cookie";
                                r("FBLogger")("ig_web").mustfix(u), a()
                            }
                        }
                    }
                },
                i = new(r("SecureMessageListener"))(window).setEventHandler(t).setSupportedOrigins([o("PolarisFacebookCookieSyncConstants").IFRAME_DOMAIN]).beginListening();
            return (function() {
                i.stopListening()
            })
        }, l = [n, a], t[0] = n, t[1] = a, t[2] = i, t[3] = l) : (i = t[2], l = t[3]), s(i, l), null
    }

    function c(e) {
        var t;
        r("InstagramODS").incr("web.cookie_sync.oo_cookie.sync_fail");
        var n = (t = e.errorDescription) != null ? t : "Error when syncing ig cookies";
        r("FBLogger")("ig_web").mustfix(n)
    }

    function d(e) {
        r("InstagramODS").incr("web.cookie_sync.oo_cookie.sync_success")
    }
    l.default = u
}), 98)
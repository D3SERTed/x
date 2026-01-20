__d("PolarisFacebookCookieSyncConstants", ["URI", "buildIframeOriginUrl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
            error: "ig_iframe_error",
            ig_sync: "ig_iframe_ig_sync",
            ig_sync_error: "ig_iframe_ig_sync_error",
            ig_sync_success: "ig_iframe_ig_sync_success",
            ready: "ig_iframe_ready",
            success: "ig_iframe_success",
            sync: "ig_iframe_fb_sync"
        },
        u = r("buildIframeOriginUrl")("https://www.facebook.com"),
        c = new(e || (e = r("URI")))(u).getDomain(),
        d = "fr";
    l.IFRAME_MESSAGES = s, l.IFRAME_ORIGIN = u, l.IFRAME_DOMAIN = c, l.FR_COOKIE_UPDATED_LOCAL_STORAGE_KEY = d
}), 98)
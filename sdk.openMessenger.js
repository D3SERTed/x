__d("sdk.openMessenger", ["sdk.UA"], function(u, t, n, r, o, a, i) {
    "use strict";
    var e = "https://itunes.apple.com/us/app/messenger/id454638411",
        l = "https://play.google.com/store/apps/details?id=com.facebook.orca",
        s = 3e3;

    function u(t) {
        var r, o, a = t.link;
        t = t.app_id, n("sdk.UA").android() ? (r = "intent://share/#Intent;package=com.facebook.orca;scheme=fb-messenger;S.android.intent.extra.TEXT=" + encodeURIComponent(a) + ";S.trigger=send_plugin;", t && (r += "S.platform_app_id=" + encodeURIComponent(t) + ";"), r += "end", o = l) : (r = "fb-messenger://share?link=" + encodeURIComponent(a), t && (r += "&app_id=" + encodeURIComponent(t)), o = e), setTimeout(function() {
            window.location.href = o
        }, s), window.location.href = r
    }
    i.default = u
}, 98)
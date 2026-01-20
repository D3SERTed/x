__d("sdk.Popup", ["sdk.Content", "sdk.Runtime", "sdk.Scribe", "sdk.UA", "sdk.feature"], function(e, t, n, r, o, a, i) {
    "use strict";

    function e(e, t) {
        var o = l({
                name: e.name,
                height: e.size.height,
                width: e.size.width,
                isOAuth: t
            }),
            a;
        return e.post ? (a = window.open("about:blank", e.id, o), a && r("sdk.Content").submitToTarget({
            url: e.url,
            target: e.id,
            params: e.params
        })) : a = window.open(e.url, e.id, o), !a && n("sdk.feature")("popup_blocker_scribe_logging", !0) && (o = t ? "POPUP_MAYBE_BLOCKED_OAUTH" : "POPUP_MAYBE_BLOCKED", r("sdk.Scribe").log("jssdk_error", {
            appId: n("sdk.Runtime").getClientID(),
            error: o,
            extra: {
                call: e.name
            }
        })), a
    }

    function l(e) {
        var t = window.screenX,
            r = window.screenY,
            o = window.outerWidth,
            a = window.outerHeight,
            i = n("sdk.UA").mobile() ? 0 : e.width,
            l = n("sdk.UA").mobile() ? 0 : e.height;
        return t = t < 0 ? window.screen.width + t : t, t = t + (o - i) / 2, o = r + (a - l) / 2.5, r = [], i !== null && r.push("width=" + i), l !== null && r.push("height=" + l), r.push("left=" + t), r.push("top=" + o), r.push("scrollbars=1"), e.isOAuth && (r.push("toolbar=0"), (!n("sdk.UA").chrome() || n("sdk.UA").chrome() < 59) && r.push("location=1")), r.join(",")
    }
    i.popup = e
}, 98)
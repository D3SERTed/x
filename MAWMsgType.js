__d("MAWMsgType", ["WAMsgType"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = function(t) {
            return g.has(t)
        },
        s = function(t) {
            return h.has(t) || g.has(t)
        },
        u = function(t) {
            return s(t) || y.has(t)
        },
        c = "EphemeralScreenshotAction",
        d = "Raven",
        m = "RavenAction",
        p = "XMA",
        _ = "BumpExistingMessage",
        f = babelHelpers.extends({}, o("WAMsgType").MSG_TYPE, {
            BUMP_EXISTING_MESSAGE: _,
            EPHEMERAL_SCREENSHOT_ACTION: c,
            RAVEN: d,
            RAVEN_ACTION: m,
            XMA: p
        }),
        g = new Set([f.IMAGE, f.VIDEO, f.PTT, f.GIF, f.STICKER, f.XMA, f.RAVEN, f.DOCUMENT_FILE, f.RECEIVER_FETCH]),
        h = new Set([f.TEXT, f.REVOKED, f.XMA, f.BUMP_EXISTING_MESSAGE, f.GROUP_POLL_CREATE]),
        y = new Set([f.FUTUREPROOF]),
        C = new Set([f.TEXT, f.IMAGE, f.VIDEO, f.PTT, f.GIF, f.STICKER, f.DOCUMENT_FILE, f.UNAVAILABLE, f.EXPIRED_EPHEMERAL, f.REVOKED, f.XMA, f.RAVEN, f.RECEIVER_FETCH]),
        b = function(t) {
            return C.has(t)
        };
    l.isMAWSupportedMediaType = e, l.isEBSupportedMsgType = s, l.isProtobufUploadSupportedMsgType = u, l.EPHEMERAL_SCREENSHOT_ACTION = c, l.MSG_TYPE = f, l.mawSupportedMediaTypes = g, l.isQuotedMsgType = b
}), 98)
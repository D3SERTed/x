__d("WAMsg", ["WAAssertUnreachable", "WAJids", "WAMsgType", "err"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.author,
            n = e.chat,
            r = e.externalId;
        return n + "_" + r + "_" + t
    }

    function s(e) {
        switch (e.type) {
            case o("WAMsgType").MSG_TYPE.TEXT:
            case o("WAMsgType").MSG_TYPE.IMAGE:
            case o("WAMsgType").MSG_TYPE.VIDEO:
            case o("WAMsgType").MSG_TYPE.PTT:
            case o("WAMsgType").MSG_TYPE.GIF:
            case o("WAMsgType").MSG_TYPE.STICKER:
            case o("WAMsgType").MSG_TYPE.RECEIVER_FETCH:
                return {
                    author: e.id.author, deleteTs: e.deleteTs, ephemeralSetting: e.ephemeralSetting, expirationTs: e.expirationTs, externalId: e.id.externalId, sentTs: e.sentTs, serverTs: e.serverTs, ts: e.ts
                };
            case o("WAMsgType").MSG_TYPE.EXPIRED_EPHEMERAL:
            case o("WAMsgType").MSG_TYPE.UNAVAILABLE:
                return {
                    author: e.id.author, externalId: e.id.externalId, sentTs: e.sentTs, ts: e.ts
                };
            default:
                return e.type, null
        }
    }

    function u(e) {
        var t = s(e);
        if (t == null) return null;
        switch (e.type) {
            case o("WAMsgType").MSG_TYPE.TEXT:
                return babelHelpers.extends({}, t, {
                    msgContent: e.msgContent,
                    type: o("WAMsgType").MSG_TYPE.TEXT
                });
            case o("WAMsgType").MSG_TYPE.IMAGE:
                return babelHelpers.extends({}, t, {
                    mediaId: e.mediaId,
                    type: o("WAMsgType").MSG_TYPE.IMAGE
                });
            case o("WAMsgType").MSG_TYPE.VIDEO:
                return babelHelpers.extends({}, t, {
                    mediaId: e.mediaId,
                    type: o("WAMsgType").MSG_TYPE.VIDEO
                });
            case o("WAMsgType").MSG_TYPE.PTT:
                return babelHelpers.extends({}, t, {
                    mediaId: e.mediaId,
                    type: o("WAMsgType").MSG_TYPE.PTT
                });
            case o("WAMsgType").MSG_TYPE.STICKER:
                return babelHelpers.extends({}, t, {
                    mediaId: e.mediaId,
                    type: o("WAMsgType").MSG_TYPE.STICKER
                });
            case o("WAMsgType").MSG_TYPE.RECEIVER_FETCH:
                return babelHelpers.extends({}, t, {
                    type: o("WAMsgType").MSG_TYPE.RECEIVER_FETCH
                });
            case o("WAMsgType").MSG_TYPE.GIF:
                return babelHelpers.extends({}, t, {
                    mediaId: e.mediaId,
                    type: o("WAMsgType").MSG_TYPE.PTT
                });
            case o("WAMsgType").MSG_TYPE.EXPIRED_EPHEMERAL:
                return babelHelpers.extends({}, t, {
                    type: o("WAMsgType").MSG_TYPE.EXPIRED_EPHEMERAL
                });
            case o("WAMsgType").MSG_TYPE.UNAVAILABLE:
                return babelHelpers.extends({}, t, {
                    type: o("WAMsgType").MSG_TYPE.UNAVAILABLE
                });
            case o("WAMsgType").MSG_TYPE.REVOKED:
            case o("WAMsgType").MSG_TYPE.REACTION:
            case o("WAMsgType").MSG_TYPE.ICDC_ALERT:
            case o("WAMsgType").MSG_TYPE.ADMIN:
            case o("WAMsgType").MSG_TYPE.FUTUREPROOF:
            case o("WAMsgType").MSG_TYPE.CIPHERTEXT:
            case o("WAMsgType").MSG_TYPE.EPHEMERAL_SETTING_ADMIN:
            case o("WAMsgType").MSG_TYPE.EPHEMERAL_SYNC_RESPONSE:
            case o("WAMsgType").MSG_TYPE.EPHEMERAL_SETTING_CHANGE_FROM_CURRENT_DEVICE:
            case o("WAMsgType").MSG_TYPE.GROUP_INVITE:
            case o("WAMsgType").MSG_TYPE.DELETE_FOR_ME:
            case o("WAMsgType").MSG_TYPE.DOCUMENT_FILE:
            case o("WAMsgType").MSG_TYPE.EDIT_ACTION:
                return null;
            default:
                return r("WAAssertUnreachable")(e.type)
        }
    }

    function c(e) {
        if (o("WAJids").isAuthorSystem(e.author)) throw r("err")("Cannot send @system messages");
        return {
            author: e.author,
            chat: e.chat,
            externalId: e.externalId
        }
    }
    l.craftWAMsgIdString = e, l.asQuotedMsg = u, l.asProtocolMsgId = c
}), 98)
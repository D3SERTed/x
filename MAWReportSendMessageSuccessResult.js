__d("MAWReportSendMessageSuccessResult", ["BrowserLockManager", "I64", "LSDatabaseSingleton", "LSIntEnum", "LSMessagingThreadAttributionType", "MAWChatJid", "MAWCurrentUser", "MAWFrontendMediaUtils", "MAWGetAttachmentTypeForSendWrittenMsg", "MAWThreadUtils", "MAWVault", "MAWXMAUtils", "MWLogSend", "MultipleTabsLogger", "URLMatcher", "asyncToGeneratorRuntime", "getErrorSafe", "justknobx", "promiseDone", "shouldUseMAWSharedWorker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;

    function c(e, t) {
        return d.apply(this, arguments)
    }

    function d() {
        return d = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            try {
                var n = yield o("MAWChatJid").toThreadKey(e.tables, t, "MAWCommonSetupBridge::sendWrittenMsg");
                return n
            } catch (e) {
                throw r("getErrorSafe")(e)
            }
        }), d.apply(this, arguments)
    }

    function m(t, a) {
        var i, l = t.externalId,
            d = null,
            m = !1,
            p = !1;
        switch (t.messageType) {
            case "editMsg":
                m = !0;
                break;
            case "revokeMsg":
                l = t.referencedExternalId;
                break;
            case "sendMsg":
                p = t.specialTextSize != null;
                break;
            case "reactionMsg":
                d = t.reaction != null ? 20 : 27;
                break;
            case "bumpMsg":
                break;
            case "noteReplyMsg":
                break;
            case "sendPoll":
                break;
            case "fixMe":
                return;
            default:
                t.messageType
        }
        var _ = null,
            f = t.isVideoGif;
        t.fileType != null && (_ = o("MAWFrontendMediaUtils").getMediaTypeAndServerMediaTypeFromBlob(t.fileType, void 0, void 0, f).mediaType);
        var g = t.xmaMessageType != null,
            h = t.quote != null || o("MAWXMAUtils").isXMAStoryReply(t.xmaMessageType),
            y = r("URLMatcher").match(o("MAWVault").unvault((i = t.content) != null ? i : "")),
            C = y != null && y.length > 0,
            b = o("MAWGetAttachmentTypeForSendWrittenMsg").getAttachmentTypeForSendWrittenMsg(t.messageType, _, p, g, m, d, h, C, f),
            v = o("MAWThreadUtils").getLSThreadTypeFromJid(t.chatJid);
        r("promiseDone")((e || (e = o("LSDatabaseSingleton"))).LSDatabaseSingleton.then((function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                var n, i = (t == null ? void 0 : t.source) != null ? t.source : (s || (s = o("LSIntEnum"))).ofNumber(r("LSMessagingThreadAttributionType").UNKNOWN),
                    d = yield c(e, t.chatJid);
                o("MWLogSend").log(e, {
                    actor: (u || (u = o("I64"))).of_string(o("MAWCurrentUser").getID()),
                    attachmentFbids: [],
                    attachmentType: b,
                    backend: 1,
                    hasReply: h,
                    initatingSource: t == null ? void 0 : t.initiatingSource,
                    messageSendDataclass: a,
                    messagingThreadId: u.to_string(d),
                    msgTtl: (n = t.ephemeralSetting) == null ? void 0 : n.ephemeralExpirationInSec,
                    offlineThreadingId: l,
                    sendType: 1,
                    source: i,
                    threadKey: d,
                    threadType: v,
                    waGroupJid: void 0
                })
            });
            return function(t) {
                return e.apply(this, arguments)
            }
        })()))
    }

    function p(e) {
        r("justknobx")._("154") && o("shouldUseMAWSharedWorker").shouldUseMAWSharedWorker() && r("BrowserLockManager") != null && !o("MultipleTabsLogger").hasUniqueLock() || m(e)
    }
    l.reportSendMessageSuccessResultFn = m, l.reportSendMessageSuccessResult = p
}), 98)
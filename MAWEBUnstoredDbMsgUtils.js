__d("MAWEBUnstoredDbMsgUtils", ["EBLogger", "MAWHandleEBRestoreWithHIM", "MAWHandleEchoProtobufsRestoreApi", "MAWMessageSortOrderUtils", "WAJids", "getErrorSafe"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = o("EBLogger").EBLogger().tags(["restore", "MAWEBUnstoredDbMsgUtils"]);

    function c(t, n, a, i) {
        var l = a != null ? a : n != null ? o("WAJids").unsafeCoerceToChatJid(n) : void 0;
        return l == null ? (u.mustfix("threadId and chatJid are both null - cannot convert protobuf to unstoredDbMsg"), []) : o("MAWHandleEchoProtobufsRestoreApi").decodeProtobufArray(t, i, void 0, new Set, new Set, new Map, new Map, new Map, !0).map(function(t) {
            var n;
            if ((t == null || (n = t.metadata) == null ? void 0 : n.messageId) != null) try {
                var a = o("MAWHandleEchoProtobufsRestoreApi").createUnstoredDbContentFromProtobufObject(t, l, i, new Map, void 0);
                if (a != null && a.unstoredDbContent.unstoredDbMsg != null) {
                    var s = a.unstoredDbContent.unstoredDbMsg,
                        c = o("MAWMessageSortOrderUtils").generateAuthoritativeMessageSortOrder(s);
                    return s.sortOrderMs = c, s
                }
            } catch (n) {
                var d = r("getErrorSafe")(n);
                u.MUSTFIX(e || (e = babelHelpers.taggedTemplateLiteralLoose(["Failed to convert protobuf to unstored db message: type: ", " error: ", ""])), t.msgType, d.message)
            }
            return null
        }).filter(Boolean)
    }

    function d(e, t) {
        return o("MAWHandleEBRestoreWithHIM").convertEchoMessages(e, t).map(function(e) {
            var t, n;
            return e == null || e.length === 0 || ((t = e[0].decodedMsg) == null ? void 0 : t.unstoredDbMsg) == null ? (u != null && u.MUSTFIX(s || (s = babelHelpers.taggedTemplateLiteralLoose(["Failed to convert echo message to unstored db message"]))), null) : (n = e[0].decodedMsg) == null ? void 0 : n.unstoredDbMsg
        }).filter(Boolean)
    }
    l.getUnstoredDbMsgFromProtobuf = c, l.getUnstoredDbMsgFromEcho = d
}), 98)
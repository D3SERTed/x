__d("LSProtobufRestoreHandler", ["CurrentUser", "LSIntEnum", "LSMEBTaskCreationSource", "LSVec", "MAWEBRestoreTrackingUtils", "MAWEBUnstoredDbMsgUtils", "MAWEncryptedBackupUtils", "MAWEncryptedBackupsDYIHandleMessageRestore", "MAWJids", "MAWJobDefinitions", "MAWRestoreProtobufsFromEncryptedBackupsDeferred", "Promise", "WAErrorMessage", "WATagsLogger", "asyncToGeneratorRuntime", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d, m, p, _, f, g, h = ["ERROR"],
        y, C, b = o("WATagsLogger").TAGS(["labyrinth_web", "protobuf_restore"]);

    function v(e, t, n, r, o, a, i, l, s, u, c, d, m) {
        return S.apply(this, arguments)
    }

    function S() {
        return S = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a, i, l, v, S, L, E, k, I, T, D, x) {
            var $ = b.TAGS([E != null ? E : "no_request_id"]),
                P = $.ERROR,
                N = babelHelpers.objectWithoutPropertiesLoose($, h),
                M = N,
                w = null;
            T != null && (w = R(T)), M.LOG(e || (e = babelHelpers.taggedTemplateLiteralLoose(["restoreProtobufs nativeop"]))), o("MAWEBRestoreTrackingUtils").markEBRestoreProtobuf(D);
            var A;
            if (a.type === "convertedProtobufs" ? A = a.convertedProtobufs : (a.type, A = o("MAWEncryptedBackupUtils").convertLSTypesToJSTypesForRestoreJob(a.decryptedMessagesProtobufs)), o("MAWEncryptedBackupUtils").logIfDuplicateMessagesFoundInRestore(A, "protobuf_restore"), E != null) try {
                o("MAWEBRestoreTrackingUtils").addQPLRestorePoint({
                    pointName: "native_op_start",
                    traceId: E
                });
                var F = o("MAWJids").toUserJid(r("CurrentUser").getAccountID()),
                    O = o("MAWEBUnstoredDbMsgUtils").getUnstoredDbMsgFromProtobuf(A, t, void 0, F);
                if (i === !0 && O.length === 0) {
                    o("MAWEBRestoreTrackingUtils").addQPLRestorePoint({
                        pointName: "hasMoreBefore_decodedMessages_inconsistency",
                        traceId: E
                    });
                    var B = A.length;
                    M.WARN(s || (s = babelHelpers.taggedTemplateLiteralLoose(["restoreProtobufs nativeop - no decoded messages but hasMoreBefore is true, messages count after decryption: ", ""])), B), b.ERROR(u || (u = babelHelpers.taggedTemplateLiteralLoose(["restoreProtobufs nativeop - no decoded messages but hasMoreBefore is true, messages count after decryption: ", ""])), B)
                }
            } catch (e) {
                var W = o("WAErrorMessage").maybeGetMessageFromError(e);
                M.WARN(c || (c = babelHelpers.taggedTemplateLiteralLoose(["restoreProtobufs nativeop - Failed to decode protobufs, with error: ", ""])), W), b.ERROR(d || (d = babelHelpers.taggedTemplateLiteralLoose(["restoreProtobufs nativeop - Failed to decode protobufs, with error: ", ""])), W)
            }
            i === !0 && A.length === 0 && (E != null && o("MAWEBRestoreTrackingUtils").addQPLRestorePoint({
                pointName: "hasMoreBefore_messages_inconsistency",
                traceId: E
            }), M.WARN(m || (m = babelHelpers.taggedTemplateLiteralLoose(["restoreProtobufs nativeop - no messages but hasMoreBefore is true"]))), b.ERROR(p || (p = babelHelpers.taggedTemplateLiteralLoose(["restoreProtobufs nativeop - no messages but hasMoreBefore is true"]))));
            var q = D != null && (C || (C = o("LSIntEnum"))).unwrapIntEnum(D) === r("LSMEBTaskCreationSource").FTS_INDEX_EB_MESSAGES_WEB;
            if (q) return E != null && o("MAWEBRestoreTrackingUtils").addQPLRestorePoint({
                pointName: "search_restore_end",
                traceId: E
            }), o("MAWEBRestoreTrackingUtils").markEBRestoreSuccess(E), (y || (y = n("Promise"))).resolve();
            var U = D != null && (C || (C = o("LSIntEnum"))).unwrapIntEnum(D) === r("LSMEBTaskCreationSource").MSGR_DYI;
            return U ? (M.LOG(_ || (_ = babelHelpers.taggedTemplateLiteralLoose(["Restoring Messenger DYI batch"]))), yield o("MAWEncryptedBackupsDYIHandleMessageRestore").handleMAWProtobufMessageRangeQueryRestore(t, A, i, l), E != null && o("MAWEBRestoreTrackingUtils").addQPLRestorePoint({
                pointName: "dyi_restore_end",
                traceId: E
            }), o("MAWEBRestoreTrackingUtils").markEBRestoreSuccess(E), (y || (y = n("Promise"))).resolve()) : (r("promiseDone")(o("MAWRestoreProtobufsFromEncryptedBackupsDeferred").call("AdvancedCrypto", o("MAWJobDefinitions").toThreadJidPrimaryId(t), A, i, l, v, S, L, E, k, I, w, D, void 0, x != null ? x : void 0), function() {
                E != null && o("MAWEBRestoreTrackingUtils").addQPLRestorePoint({
                    pointName: "native_op_end",
                    traceId: E
                })
            }, function(e) {
                var t = o("WAErrorMessage").maybeGetMessageFromError(e);
                M.WARN(f || (f = babelHelpers.taggedTemplateLiteralLoose(["restoreProtobufs nativeop - Failed to restore protobufs, with error: ", ""])), t), b.ERROR(g || (g = babelHelpers.taggedTemplateLiteralLoose(["restoreProtobufs nativeop - Failed to restore protobufs, with error: ", ""])), t);
                var n = {
                    string: {
                        error: t
                    }
                };
                E != null && o("MAWEBRestoreTrackingUtils").markEBRestoreFail(E, !1, "native_op_reject", n)
            }), (y || (y = n("Promise"))).resolve())
        }), S.apply(this, arguments)
    }

    function R(e) {
        return r("LSVec").toArray(e).map(function(e) {
            return o("MAWJobDefinitions").toEncodedEchoMessage(e)
        })
    }
    l.handleProtobufRestoreHelper = v, l.convertLSEchoMessageVecToArray = R
}), 98)
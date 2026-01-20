__d("MAWEncryptedBackupsDYIHandleMessageRestore", ["EncryptedBackupsDYIHandleMessageRestore", "EncryptedBackupsDYISingleton", "I64", "LSDatabaseSingleton", "LSIntEnum", "LSMEBTaskCreationSource", "MAWEBRestoreTrackingUtils", "MAWEncryptedBackupsDYIProcessProtobufMessages", "MAWJobDefinitions", "MAWThreadKeyUtils", "MpsOverBridge", "MpsTypes", "WAJids", "asyncToGeneratorRuntime", "justknobx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d = (s || (s = o("LSIntEnum"))).ofNumber(r("LSMEBTaskCreationSource").MSGR_DYI),
        m = r("justknobx")._("467"),
        p = (function() {
            var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, a) {
                o("MAWEBRestoreTrackingUtils").markEBRestoreDYI(r("LSMEBTaskCreationSource").MSGR_DYI);
                var i = o("WAJids").createJidUtils({
                        platform: "msgr"
                    }).toUserJid(a),
                    l = o("MpsTypes").toTimestamp(Number(n)),
                    s = yield o("MpsOverBridge").mps().loadMessages({
                        config: {
                            persistToReverb: "no-persist",
                            shouldFetchSupplementals: !0,
                            shouldFetchTags: !1,
                            strategy: "remote-only"
                        },
                        debug: {
                            purpose: "dyi"
                        },
                        direction: "desc",
                        from: [l, null],
                        numMessages: m,
                        source: r("LSMEBTaskCreationSource").MSGR_DYI,
                        threadId: o("MpsTypes").toThreadId(i)
                    });
                if (!s.success) {
                    o("EncryptedBackupsDYISingleton").getSingleton().getLogger().ERROR(e || (e = babelHelpers.taggedTemplateLiteralLoose(["Message batch query failed for thread ", ": ", ""])), a, s.error), o("EncryptedBackupsDYISingleton").getSingleton().deleteThreadKeyFromThreadsRestoreInProgress(o("MAWThreadKeyUtils").toStringThreadKey(a));
                    return
                }
                var c = s.value,
                    d = c.cursorInfo,
                    p = c.messages,
                    f = (d == null ? void 0 : d.endCursor) != null ? (u || (u = o("I64"))).of_float(d.endCursor[0]) : void 0;
                yield _(a, p.map(o("MAWJobDefinitions").mpsMessageToEncryptedBackupsMessage), d.hasNext, f)
            });
            return function(n, r, o) {
                return t.apply(this, arguments)
            }
        })();

    function _(e, t, n, r) {
        return f.apply(this, arguments)
    }

    function f() {
        return f = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, r) {
            var a = yield(c || (c = o("LSDatabaseSingleton"))).LSDatabaseSingleton;
            yield o("EncryptedBackupsDYIHandleMessageRestore").handleMessageRangeQueryRestore(a, e, t, n, r, o("MAWEncryptedBackupsDYIProcessProtobufMessages").processEBProtobufMessagesForDYI, p)
        }), f.apply(this, arguments)
    }
    l.taskCreationSource = d, l.MESSENGER_DYI_BATCH_SIZE = m, l.issueNextRangeQuery = p, l.handleMAWProtobufMessageRangeQueryRestore = _
}), 98)
__d("MpsTypes", ["$InternalEnum", "WAStanzaUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e
    }

    function s(e) {
        return e
    }

    function u(e) {
        return e
    }

    function c(e) {
        return o("WAStanzaUtils").toStanzaId(e)
    }

    function d(e) {
        return e
    }

    function m(e) {
        return e
    }
    var p = n("$InternalEnum").Mirrored(["Send", "Receive"]),
        _ = n("$InternalEnum").Mirrored(["InProgress", "Completed"]),
        f = n("$InternalEnum")({
            Unknown: 0,
            Noop: 1,
            UpsertTopLevel: 2,
            UpsertSupplemental: 3,
            DeleteTopLevel: 4,
            DeleteTopLevelWithPlaceholder: 5,
            Preprocess: 6,
            DeleteSupplemental: 7,
            DeleteThread: 8
        });
    l.toBytes = e, l.toTimestamp = s, l.toMessageId = u, l.messageIdToStanzaId = c, l.toThreadId = d, l.toSupplementalKey = m, l.InsertionSource = p, l.MawDBMigrationState = _, l.ActionType = f
}), 98)
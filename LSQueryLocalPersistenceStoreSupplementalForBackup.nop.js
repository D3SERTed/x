__d("LSQueryLocalPersistenceStoreSupplementalForBackup.nop", ["Promise", "ReQL", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
        var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, r, a, i, l) {
            var s = yield o("ReQL").firstAsync(o("ReQL").fromTableDescending(t.local_message_persistence_store_supplemental).filter(function(e) {
                var t = e.supplementalKey,
                    n = e.threadId,
                    r = e.toplevelOfflineThreadingId;
                return n === a && r === i && t === l
            }));
            return s == null ? (e || (e = n("Promise"))).resolve([void 0, void 0]) : (e || (e = n("Promise"))).resolve([s.messagePayload, s.messageTimestampMs])
        });

        function r(e, n, r, o, a) {
            return t.apply(this, arguments)
        }
        return r
    })();
    s.__nop_name__ = "LSQueryLocalPersistenceStoreSupplementalForBackup", l.default = s
}), 98)
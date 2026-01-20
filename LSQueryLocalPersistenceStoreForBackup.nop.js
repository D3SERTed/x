__d("LSQueryLocalPersistenceStoreForBackup.nop", ["Promise", "ReQL", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
        var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, r, a, i) {
            var l = yield o("ReQL").toArrayAsync(o("ReQL").fromTableDescending(t.local_message_persistence_store).filter(function(e) {
                var t = e.offlineThreadingId,
                    n = e.threadId;
                return n === a && i === t
            }));
            if (l.length === 0) return (e || (e = n("Promise"))).resolve([void 0, void 0, !1]);
            var s = l[0];
            return (e || (e = n("Promise"))).resolve([s.messagePayload, s.messageTimestampMs, !1])
        });

        function r(e, n, r, o) {
            return t.apply(this, arguments)
        }
        return r
    })();
    s.__nop_name__ = "LSQueryLocalPersistenceStoreForBackup", l.default = s
}), 98)
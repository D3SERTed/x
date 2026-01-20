__d("LSQueryLocalPersistenceStoreTagsForBackup.nop", ["LSVec", "Promise", "ReQL", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = ":",
        u = (function() {
            var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a, i, l) {
                var u = yield o("ReQL").firstAsync(o("ReQL").fromTableDescending(t.local_message_persistence_store_tag_index.index("offlineThreadingId")).getKeyRange(l, i));
                if (u == null) return (e || (e = n("Promise"))).resolve([r("LSVec").ofArray([])]);
                var c = u.tag;
                return (e || (e = n("Promise"))).resolve([r("LSVec").ofArray(c.split(s))])
            });

            function a(e, n, r, o) {
                return t.apply(this, arguments)
            }
            return a
        })();
    u.__nop_name__ = "LSQueryLocalPersistenceStoreTagsForBackup", l.default = u
}), 98)
__d("EBMinosSaveNewMailboxKey", ["EBMinosDb", "EBMinosMailboxKeysCache", "asyncToGeneratorRuntime", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, a, i, l) {
            var s = {
                    contact_id: e,
                    encryption_public_key: t,
                    epoch_anon_id: n,
                    epoch_head: a,
                    epoch_head_creation_time: i,
                    public_key_fbid: l
                },
                u = yield o("EBMinosDb").getEBMinosDb();
            yield u.runInTransaction(["secure_minos_mailbox_keys"], "readwrite", function(e) {
                return e.stores.secure_minos_mailbox_keys.bulkPut([s])
            }, "SaveNewMailboxKey"), r("gkx")("16129") && o("EBMinosMailboxKeysCache").setCachedMailboxKeys(e, s)
        });
        return function(n, r, o, a, i, l) {
            return e.apply(this, arguments)
        }
    })();
    l.saveNewMailboxKey = e
}), 98)
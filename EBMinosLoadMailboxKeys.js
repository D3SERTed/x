__d("EBMinosLoadMailboxKeys", ["EBMinosDb", "EBMinosMailboxKeysCache", "asyncToGeneratorRuntime", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            if (r("gkx")("16129")) {
                var t = o("EBMinosMailboxKeysCache").getCachedMailboxKeys(e);
                if (t != null) return t.mailboxKeys
            }
            var n = yield o("EBMinosDb").getEBMinosDb(), a = yield n.runInTransaction(["secure_minos_mailbox_keys"], "readonly", function(t) {
                return t.stores.secure_minos_mailbox_keys.get(e)
            }, "LoadMailboxKeys");
            return a != null && r("gkx")("16129") && o("EBMinosMailboxKeysCache").setCachedMailboxKeys(e, a), a
        });
        return function(n) {
            return e.apply(this, arguments)
        }
    })();
    l.loadMailboxKeys = e
}), 98)
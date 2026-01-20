__d("EBMinosWriteMinosPublicKeysForRecipient", ["EBMinosHasNewerMailboxKeys", "EBMinosLogger", "EBMinosSaveNewMailboxKey", "EBMinosSecureMailboxKeysForContact", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(e) {
        return c.apply(this, arguments)
    }

    function c() {
        return c = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
            var n = t.contactId,
                r = t.encryptionPublicKey,
                a = t.epochAnonId,
                i = t.epochHead,
                l = t.epochHeadCreationTime,
                u = t.publicKeyFbid,
                c = yield o("EBMinosSecureMailboxKeysForContact").getSecureMailboxKeysForContact(n);
            if (i == null || l == null) {
                (c == null ? void 0 : c.epoch_head) != null && (c == null ? void 0 : c.epoch_head_creation_time) != null && (o("EBMinosLogger").minosLogger.DEV(e || (e = babelHelpers.taggedTemplateLiteralLoose(["Deleting mailbox keys for contact: ", ""])), n), yield o("EBMinosSaveNewMailboxKey").saveNewMailboxKey(n, r, a, i, l, u));
                return
            }
            o("EBMinosHasNewerMailboxKeys").hasNewerMailboxKeys(c, i, l) && (o("EBMinosLogger").minosLogger.DEV(s || (s = babelHelpers.taggedTemplateLiteralLoose(["Writing new mailbox keys for contact: ", ""])), n), yield o("EBMinosSaveNewMailboxKey").saveNewMailboxKey(n, r, a, i, l, u))
        }), c.apply(this, arguments)
    }
    l.writeMinosMailboxKeysForRecipient = u
}), 98)
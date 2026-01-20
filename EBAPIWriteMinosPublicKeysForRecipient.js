__d("EBAPIWriteMinosPublicKeysForRecipient", ["EBMinosWriteMinosPublicKeysForRecipient"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.contactId,
            n = e.encryptionPublicKey,
            r = e.epochAnonId,
            a = e.epochHead,
            i = e.epochHeadCreationTime,
            l = e.publicKeyFbid;
        return o("EBMinosWriteMinosPublicKeysForRecipient").writeMinosMailboxKeysForRecipient({
            contactId: t,
            encryptionPublicKey: n,
            epochAnonId: r,
            epochHead: a,
            epochHeadCreationTime: i,
            publicKeyFbid: l
        })
    }
    l.writeMinosMailboxKeysForRecipientAPI = e
}), 98)
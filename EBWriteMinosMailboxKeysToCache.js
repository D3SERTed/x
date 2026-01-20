__d("EBWriteMinosMailboxKeysToCache", ["EBAPIWriteMinosPublicKeysForRecipient", "FBLogger", "Promise", "cr:12495", "getErrorSafe", "getSafeQplErrorMessage", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(t) {
        var a = t.contactId,
            i = t.encryptionPublicKey,
            l = t.epochAnonId,
            u = t.epochHead,
            c = t.epochHeadCreationTime,
            d = t.publicKeyFbid,
            m = t.qplFlow;
        return m.addPoint("write_keys_start", {
            string: {
                contactId: a
            }
        }), n("cr:12495") != null && r("promiseDone")(n("cr:12495").writeStorageAlertAndAdminMessageBridgedAPI(a, u, c)), r("promiseDone")(o("EBAPIWriteMinosPublicKeysForRecipient").writeMinosMailboxKeysForRecipientAPI({
            contactId: a,
            encryptionPublicKey: i,
            epochAnonId: l,
            epochHead: u,
            epochHeadCreationTime: c,
            publicKeyFbid: d
        }), function() {
            m.addPoint("write_keys_end"), m.endSuccess()
        }, function(t) {
            var n = r("getErrorSafe")(t);
            m.addPoint("write_keys_end"), r("FBLogger")("wmi").MUSTFIX(e || (e = babelHelpers.taggedTemplateLiteralLoose(["[labyrinth_web minos] error writing minos mailbox keys to cache: ", ""])), n.message), m.endFailWithError("runtime-error", o("getSafeQplErrorMessage").getSafeQPLErrorMessage(n))
        }), (s || (s = n("Promise"))).resolve()
    }
    l.writeMinosMailboxKeysToCache = u
}), 98)
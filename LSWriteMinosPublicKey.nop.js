__d("LSWriteMinosPublicKey.nop", ["EBMinosInterfaceTypes", "EBMinosQplFlow", "I64", "Promise", "WALongInt", "WATimeUtils", "cr:12497", "gkx", "promiseDone", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = r("requireDeferred")("EBWriteMinosMailboxKeysToCache").__setRef("LSWriteMinosPublicKey.nop"),
        c = function(a, i, l, c, d, m, p, _, f, g, h, y) {
            if (!(r("gkx")("20911") || r("gkx")("17219")) || p == null) return (s || (s = n("Promise"))).resolve();
            var t = o("EBMinosQplFlow").startMinosWritePublicKeysQpl();
            return n("cr:12497") != null && t.addAnnotations({
                bool: {
                    isBackendSetupInProgress: n("cr:12497").isBackendSetupInProgress(),
                    isBackendSetupSuccessful: n("cr:12497").isBackendSetupSuccessful()
                }
            }), c == null || d == null || m == null || _ == null ? (t.endFailWithError("missing_required_values"), (s || (s = n("Promise"))).resolve()) : (t.addPoint("mailbox_to_cache_deferred_load_start"), r("promiseDone")(u.load().then(function(n) {
                var r;
                return t.addPoint("mailbox_to_cache_deferred_load_end"), n.writeMinosMailboxKeysToCache({
                    contactId: (r = o("EBMinosInterfaceTypes")).unsafeCastToUserFbId((e || (e = o("I64"))).to_string(l)),
                    encryptionPublicKey: o("EBMinosInterfaceTypes").unsafeCastToMailboxEncryptionPK(m),
                    epochAnonId: o("EBMinosInterfaceTypes").unsafeCastToBase64StringIntToEpochNumber(c),
                    epochHead: o("EBMinosInterfaceTypes").unsafeCastToEpochHead(p),
                    epochHeadCreationTime: o("EBMinosInterfaceTypes").unsafeCastToEpochCreationTime(o("WATimeUtils").castLongIntToUnixTime(o("WALongInt").decimalStringToLongInt(e.to_string(d)))),
                    publicKeyFbid: o("EBMinosInterfaceTypes").unsafeCastToMailboxFbId(o("WALongInt").decimalStringToLongInt(e.to_string(_))),
                    qplFlow: t
                })
            })), (s || (s = n("Promise"))).resolve())
        };
    c.__nop_name__ = "LSWriteMinosPublicKey", l.default = c
}), 98)
__d("PolarisEncryptionKeysStore", ["InstagramPasswordEncryption"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = null;

    function s() {
        return e == null && (e = {
            keyId: r("InstagramPasswordEncryption").key_id,
            publicKey: r("InstagramPasswordEncryption").public_key,
            version: r("InstagramPasswordEncryption").version
        }), e
    }

    function u() {
        return s().keyId
    }

    function c() {
        return s().publicKey
    }

    function d() {
        return s().version
    }

    function m(t, n, r) {
        e = {
            keyId: t,
            publicKey: n,
            version: r
        }
    }
    l.getKeyId = u, l.getPublicKey = c, l.getVersion = d, l.setEncryptionKeys = m
}), 98)
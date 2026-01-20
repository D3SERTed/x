__d("PolarisEncryptionUtils", ["FBBrowserPasswordEncryption", "FBLogger", "PolarisEncryptionKeysStore", "PolarisFBBrowserPasswordFormatter"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = o("PolarisEncryptionKeysStore").getKeyId(),
            a = o("PolarisEncryptionKeysStore").getPublicKey(),
            i = o("PolarisEncryptionKeysStore").getVersion();
        if (n == null || a == null) throw r("FBLogger")("instagram_web").mustfixThrow("Encryption Failure: failed to retrieve keyId and/or publicKey");
        return o("FBBrowserPasswordEncryption").encryptPassword(+n, a, e, t, parseInt(i, 10), o("PolarisFBBrowserPasswordFormatter").PWD_ENC_TAG_BROWSER)
    }
    l.encryptAndFormat = e
}), 98)
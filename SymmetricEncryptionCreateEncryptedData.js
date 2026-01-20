__d("SymmetricEncryptionCreateEncryptedData", ["CryptoLogger", "EncryptedBackupsSymmetricEncryptionUtils", "HChaCha20", "Promise", "RetUtil", "SymmetricEncryptionPaddingUtils", "XPlatReactCrypto"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = function(r, a, i) {
        var t = o("CryptoLogger").CryptoLogger("symmetric_encryption_create_encrypted_data"),
            l = o("SymmetricEncryptionPaddingUtils").padData(i),
            s = o("XPlatReactCrypto").getRandomValues(new Uint8Array(o("EncryptedBackupsSymmetricEncryptionUtils").totalNonceLengthInBytes)),
            u = new(o("HChaCha20")).HChaCha20,
            c = u.hChaCha20Bytes(s.slice(0, o("EncryptedBackupsSymmetricEncryptionUtils").hChaCha20SubKeyNonceLengthInBytes).buffer, r);
        return o("XPlatReactCrypto").subtleImportKey("raw", c, "AES-GCM", !1, ["encrypt"]).then(function(e) {
            return o("XPlatReactCrypto").subtleEncrypt({
                additionalData: a,
                iv: new Uint8Array(s.slice(o("EncryptedBackupsSymmetricEncryptionUtils").hChaCha20SubKeyNonceLengthInBytes).buffer),
                name: "AES-GCM",
                tagLength: o("EncryptedBackupsSymmetricEncryptionUtils").aesGcmTagLength
            }, e, l)
        }).then(function(t) {
            var r = s.byteLength + t.byteLength,
                a = new Uint8Array(r);
            return a.set(s), a.set(new Uint8Array(t), o("EncryptedBackupsSymmetricEncryptionUtils").totalNonceLengthInBytes), (e || (e = n("Promise"))).resolve(o("RetUtil").getNullableRetResult(a.buffer))
        }).catch(function(r) {
            return o("CryptoLogger").captureError(t, r).mustfix("symmetric data encryption failed"), (e || (e = n("Promise"))).resolve(o("RetUtil").getNullableRetResult())
        })
    };
    l.default = s
}), 98)
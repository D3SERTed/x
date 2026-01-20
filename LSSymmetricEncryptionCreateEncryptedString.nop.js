__d("LSSymmetricEncryptionCreateEncryptedString.nop", ["Base64Utils", "CryptoLogger", "LSCryptoUtils", "LSSymmetricEncryptionCreateEncryptedData.nop", "Promise", "RetUtil"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = function(a, i, l, s, u) {
        var t = o("CryptoLogger").CryptoLogger("symmetric_encryption_create_encrypted_string");
        return r("LSSymmetricEncryptionCreateEncryptedData.nop")(a, i, l, s, o("LSCryptoUtils").strToBuf(u)).then(function(e) {
            return e[0]
        }).then(function(t) {
            return (e || (e = n("Promise"))).resolve(o("RetUtil").getNullableRetResult(t ? o("Base64Utils").fromArrayBuffer(t) : void 0))
        }).catch(function(r) {
            return o("CryptoLogger").captureError(t, r).mustfix("symmetric string encryption failed"), (e || (e = n("Promise"))).resolve(o("RetUtil").getNullableRetResult())
        })
    };
    s.__nop_name__ = "LSSymmetricEncryptionCreateEncryptedString", l.default = s
}), 98)
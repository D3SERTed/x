__d("OpeEncrypt", ["CryptoLogger", "I64", "LSResult", "OrderPreservingEncryption"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, n, a) {
        var i = o("CryptoLogger").CryptoLogger("ope_encrypt");
        return o("OrderPreservingEncryption").encryptBigEndianBytes((e || (e = o("I64"))).to_int32(a), 1, t, new Uint8Array(n)).then(function(e) {
            return r("LSResult")(e.buffer)
        }, function(e) {
            throw o("CryptoLogger").captureError(i, e).mustfix("OpeEncrypt_impl failed"), e
        })
    }
    l.OpeEncrypt = s
}), 98)
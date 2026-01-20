__d("Hmac_v2", ["CryptoLogger", "LSResult", "PakeCpaceUtils", "Promise", "WACryptoSha256HmacBuilder"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = function(a, i) {
        try {
            var t = new(o("WACryptoSha256HmacBuilder")).Sha256HMacBuilder(new Uint8Array(a)).update(new Uint8Array(i)).finish();
            return (e || (e = n("Promise"))).resolve(r("LSResult")(o("PakeCpaceUtils").typedArrayToBuffer(t)))
        } catch (e) {
            throw o("CryptoLogger").captureError(o("CryptoLogger").CryptoLogger("hmac_v2"), e).mustfix("Crypto signing failed: data length: %s, was_timeout: %s", i == null ? void 0 : i.byteLength, !1), e
        }
    };
    l.default = s
}), 98)
__d("OcmfClientMap", ["CryptoLogger", "LSCryptoUtils", "Promise", "requireDeferred", "tweetnacl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("requireDeferred")("ristretto255").__setRef("OcmfClientMap"),
        u = function(r, a) {
            var t = o("tweetnacl").hash(o("LSCryptoUtils").bufToUint8(a));
            return (e || (e = n("Promise"))).all([t, s.load()]).then(function(e) {
                var t = e[0],
                    n = e[1],
                    o = n.fromHash(new Uint8Array(t)),
                    a = n.scalarMult(new Uint8Array(r), o);
                return a.buffer
            }).catch(function(e) {
                throw o("CryptoLogger").captureError(o("CryptoLogger").CryptoLogger("ocmf_client_map"), e).mustfix("Failed OcmfClientMap."), e
            })
        };
    l.default = u
}), 98)
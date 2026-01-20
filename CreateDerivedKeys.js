__d("CreateDerivedKeys", ["CryptoLogger", "I64", "LSMaxInt32", "LSVec", "Promise", "RetUtil", "XPlatReactCrypto"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(t, a, i, l) {
        var u = o("CryptoLogger").CryptoLogger("create_derived_keys");
        if (l.length < 1 || l.some(function(e) {
                return (s || (s = o("I64"))).gt(e, r("LSMaxInt32"))
            })) return u.mustfix("Invalid key lengths for derive keys"), (e || (e = n("Promise"))).resolve(o("RetUtil").getNullableRetResult(void 0));
        var c = l.map((s || (s = o("I64"))).to_int32),
            d = l.map(s.to_int32).reduce(function(e, t) {
                return e + t
            }, 0),
            m = function(t) {
                for (var e = [], n = 0, a = 0, i = c.length; a < i; ++a) {
                    var l = n + c[a];
                    e.push(t.slice(n, l).buffer), n = l
                }
                return o("RetUtil").getNullableRetResult(r("LSVec").ofArray(e))
            };
        return o("XPlatReactCrypto").subtleImportKey("raw", i, "HKDF", !1, ["deriveBits"]).then(function(e) {
            return o("XPlatReactCrypto").subtleDeriveBits({
                hash: "SHA-256",
                info: t,
                name: "HKDF",
                salt: a != null ? a : new Uint8Array(10).buffer
            }, e, d * 8)
        }).then(function(e) {
            var t = new Uint8Array(e);
            return m(t)
        }).catch(function(e) {
            return u.catching(e).mustfix("Failed to create derived keys"), o("RetUtil").getNullableRetResult()
        })
    }
    l.CreateDerivedKeys = u
}), 98)
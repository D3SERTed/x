__d("OrderPreservingEncryption", ["FBLogger", "LSCryptoUtils", "Promise", "UInt8Array", "XPlatReactCrypto"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        return o("XPlatReactCrypto").getRandomValues(new Uint8Array(32)).buffer
    }

    function u(e) {
        var t = e.length;
        return t % 2 !== 0 ? "0" + e : e
    }

    function c(e) {
        for (var t = BigInt(e), n = u(t.toString(16)), r = n.length, o = r / 2, a = [], i = 0; i < o; ++i) a.push(i * 2);
        return new Uint8Array(a.map(function(e) {
            var t = e + 2;
            return n.slice(e, t)
        }).map(function(e) {
            return parseInt(e, 16)
        }))
    }

    function d(e) {
        var t = e.map(function(e) {
            return e._0
        });
        return {
            _0: o("UInt8Array").concatBytes(t)
        }
    }

    function m(e) {
        return "OPE key has length " + String(e) + ", expected  " + String(32)
    }

    function p(e, t, n) {
        var r = new ArrayBuffer(0);
        return o("XPlatReactCrypto").subtleImportKey("raw", e.buffer, "HKDF", !1, ["deriveKey", "deriveBits"]).then(function(e) {
            return o("XPlatReactCrypto").subtleDeriveBits({
                hash: "SHA-256",
                info: t.buffer,
                name: "HKDF",
                salt: r
            }, e, n * 8)
        }).then(function(e) {
            return {
                _0: new Uint8Array(e)
            }
        })
    }

    function _(e, t) {
        return {
            _0: o("LSCryptoUtils").modAddBytes(e._0, t)
        }
    }

    function f(t, a, i, l) {
        var s = i.byteLength;
        if (s !== 32) throw r("FBLogger")("wmi_eb").mustfixThrow(m(s));
        var u = l.byteLength,
            c = function(t, n) {
                var e = new Uint8Array(1 + u),
                    r = new Uint8Array(u - n).fill(0);
                return e.set([n]), e.set(t.subarray(0, n), 1), e.set(r, n + 1), e
            };
        if (u >= 255) throw r("FBLogger")("wmi_eb").mustfixThrow("Input is too large");
        var f = Array.from(l).map(function(e, n) {
            var r = c(l, n),
                o = new Uint8Array(t);
            o[t - 1] = e;
            var a = new Uint8Array(i);
            return p(a, r, t).then(function(e) {
                return _(e, o)
            })
        });
        return (e || (e = n("Promise"))).all(f).then(function(e) {
            return o("UInt8Array").concatBytes([new Uint8Array([a]), d(e)._0])
        })
    }

    function g(e, t, n, r) {
        var o = c(r);
        return f(e, t, n, o)
    }
    l.keyGen = s, l.intStringToBEBytes = c, l.buildKeyLengthErrorMsg = m, l.encryptBigEndianBytes = f, l.encryptIntString = g
}), 98)
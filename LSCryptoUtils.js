__d("LSCryptoUtils", ["FBLogger", "XPlatReactTextDecoder", "XPlatReactTextEncoder"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return new Uint8Array(e)
    }

    function s(e) {
        var t = new(o("XPlatReactTextEncoder")).TextEncoder;
        return t.encode(e)
    }

    function u(e) {
        var t = new(o("XPlatReactTextDecoder")).TextDecoder;
        return t.decode(e)
    }

    function c(e) {
        return u(new Uint8Array(e))
    }

    function d(e) {
        return s(e).buffer
    }

    function m(e, t) {
        var n = e.byteLength,
            o = t.byteLength;
        if (n !== o) throw r("FBLogger")("messenger_web").mustfixThrow("[LS] Mismatched lengths for modAdd, %d != %d", n, o);
        var a = new Uint8Array(n);
        return new Uint8Array(n).reduceRight(function(n, r, o) {
            var i = e[o],
                l = t[o],
                s = i + l + n,
                u = s > 255 ? [s - 256, 1] : [s, 0];
            return a[o] = u[0], u[1]
        }, 0), a
    }
    l.bufToUint8 = e, l.strToUint8 = s, l.uint8ToStr = u, l.bufToStr = c, l.strToBuf = d, l.modAddBytes = m
}), 98)
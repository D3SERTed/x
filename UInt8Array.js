__d("UInt8Array", ["XPlatReactCrypto"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.length;
        if (t > 0 && t % 2 === 0 && /^[\da-f]+$/gi.test(e)) {
            for (var n = [], r = 0, o = t / 2 | 0; r < o; ++r) {
                var a = parseInt(e.substring(r << 1, (r << 1) + 2 | 0), 16);
                n.push(a)
            }
            return new Uint8Array(n)
        }
    }

    function s(e) {
        return o("XPlatReactCrypto").getRandomValues(new Uint8Array(e)).buffer
    }

    function u(e) {
        var t = e.filter(function(e) {
                return e.byteLength !== 0
            }),
            n = t.reduce(function(e, t) {
                return e + t.byteLength | 0
            }, 0),
            r = new Uint8Array(n);
        return t.reduce(function(e, t) {
            return r.set(t, e), e + t.byteLength | 0
        }, 0), r
    }
    l.fromHexString = e, l.getBufferWithRandomValuesFromLength = s, l.concatBytes = u
}), 98)
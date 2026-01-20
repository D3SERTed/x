__d("SymmetricEncryptionPaddingUtils", ["XPlatReactTextEncoder"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        if (e < 10) return 10 - e;
        var t = Math.floor(Math.log2(e)),
            n = Math.floor(Math.log2(t)) + 1,
            r = t - n,
            o = (1 << r) - 1,
            a = e + o & (o ^ -1);
        return a - e
    }

    function s(t) {
        var n = Uint32Array.BYTES_PER_ELEMENT,
            r = t.byteLength,
            o = e(r),
            a = n + r + o,
            i = new DataView(new ArrayBuffer(a));
        i.setUint32(0, r);
        var l = new Uint8Array(i.buffer);
        return l.set(new Uint8Array(t), n), l.buffer
    }

    function u(e) {
        var t = new(o("XPlatReactTextEncoder")).TextEncoder,
            n = t.encode(e).buffer;
        return s(n)
    }

    function c(e) {
        var t = Uint32Array.BYTES_PER_ELEMENT,
            n = new DataView(e);
        if (!(n.byteLength < t)) {
            var r = e.byteLength,
                o = n.getUint32(0),
                a = r - t;
            if (o >= 0 && o <= a) return e.slice(t, t + o)
        }
    }
    l.getPaddingLength = e, l.padData = s, l.pad = u, l.stripPadding = c
}), 98)
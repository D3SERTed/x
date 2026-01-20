__d("HChaCha20", ["err"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e() {}
        e.fromHexString = function(t) {
            var e = t.match(/[A-Fa-f0-9]{1,2}/g);
            if (t.length === 0 || t.length % 2 !== 0 || e == null) throw r("err")('The string "' + t + '" is not valid hex.');
            return new Uint8Array(e.map(function(e) {
                return parseInt(e, 16)
            }))
        }, e.bufferToUint32Array = function(t) {
            for (var e = new DataView(t), n = [], r = t.byteLength / 4, o = 0; o < r; o++) n.push(new DataView(e.buffer.slice(o * 4, o * 4 + 4)).getInt32(0));
            return Uint32Array.from(n)
        }, e.rotate = function(t, n) {
            var e = t & 4294967295,
                r = n & 31;
            return (e << r | e >>> 32 - r) >>> 0
        }, e.quarterRound = function(n, r, o, a) {
            var t = n,
                i = r,
                l = o,
                s = a;
            return t = t + i & 4294967295, s = e.rotate(s ^ t, 16), l = l + s & 4294967295, i = e.rotate(i ^ l, 12), t = t + i & 4294967295, s = e.rotate(s ^ t, 8), l = l + s & 4294967295, i = e.rotate(i ^ l, 7), [t >>> 0, i >>> 0, l >>> 0, s >>> 0]
        };
        var t = e.prototype;
        return t.createHCtx = function(n, o) {
            var t = new Uint32Array(16),
                a = e.fromHexString("657870616e642033322d62797465206b");
            if (a.byteLength !== 16) throw r("err")("Could not create context. Invalid constant buffer length of " + a.byteLength + ". Expected a length of 16");
            if (n.byteLength !== 32) throw r("err")("Could not create context. Invalid key buffer length of " + n.byteLength + ". Expected a length of 32");
            if (o.byteLength !== 16) throw r("err")("Could not create context. Invalid nonce buffer length of " + o.byteLength + ". Expected a length of 16");
            var i = e.bufferToUint32Array(a.buffer),
                l = e.bufferToUint32Array(n),
                s = e.bufferToUint32Array(o);
            return t.set(i), t.set(l, i.length), t.set(s, i.length + l.length), t.buffer
        }, t.hChaCha20Bytes = function(n, r) {
            for (var t = new DataView(this.createHCtx(r, n)), o = t.getInt32(0), a = t.getInt32(4), i = t.getInt32(8), l = t.getInt32(12), s = t.getInt32(16), u = t.getInt32(20), c = t.getInt32(24), d = t.getInt32(28), m = t.getInt32(32), p = t.getInt32(36), _ = t.getInt32(40), f = t.getInt32(44), g = t.getInt32(48), h = t.getInt32(52), y = t.getInt32(56), C = t.getInt32(60), b = 0; b < 10; b++) {
                var v = e.quarterRound(o, s, m, g);
                o = v[0], s = v[1], m = v[2], g = v[3];
                var S = e.quarterRound(a, u, p, h);
                a = S[0], u = S[1], p = S[2], h = S[3];
                var R = e.quarterRound(i, c, _, y);
                i = R[0], c = R[1], _ = R[2], y = R[3];
                var L = e.quarterRound(l, d, f, C);
                l = L[0], d = L[1], f = L[2], C = L[3];
                var E = e.quarterRound(o, u, _, C);
                o = E[0], u = E[1], _ = E[2], C = E[3];
                var k = e.quarterRound(a, c, f, g);
                a = k[0], c = k[1], f = k[2], g = k[3];
                var I = e.quarterRound(i, d, m, h);
                i = I[0], d = I[1], m = I[2], h = I[3];
                var T = e.quarterRound(l, s, p, y);
                l = T[0], s = T[1], p = T[2], y = T[3]
            }
            return Uint32Array.from([o, a, i, l, g, h, y, C]).buffer
        }, e
    })();
    l.HChaCha20 = e
}), 98)
__d("EnvelopeEncryption", ["Promise", "tweetnacl-sealedbox-js"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = window.crypto || window.msCrypto,
        u = 64,
        c = 1,
        d = 1,
        m = 1,
        p = 2,
        _ = 32,
        f = 16,
        g = d + m + p + _ + r("tweetnacl-sealedbox-js").overheadLength + f;

    function h(e, t) {
        return r("tweetnacl-sealedbox-js").seal(e, t)
    }

    function y(e) {
        for (var t = [], n = 0; n < e.length; n += 2) t.push(parseInt(e.slice(n, n + 2), 16));
        return new Uint8Array(t)
    }

    function C(t, o, a, i) {
        var l = g + a.length;
        if (o.length != u) throw new Error("public key is not a valid hex sting");
        var C = y(o);
        if (!C) throw new Error("public key is not a valid hex string");
        var b = new Uint8Array(l),
            v = 0;
        b[v] = c, v += d, b[v] = t, v += m;
        var S = {
                name: "AES-GCM",
                length: _ * 8
            },
            R = {
                name: "AES-GCM",
                iv: new Uint8Array(12),
                additionalData: i,
                tagLen: f
            };
        return s.subtle.generateKey(S, !0, ["encrypt", "decrypt"]).then(function(t) {
            var r = s.subtle.exportKey("raw", t),
                o = s.subtle.encrypt(R, t, a.buffer);
            return (e || (e = n("Promise"))).all([r, o])
        }).then(function(e) {
            var t = new Uint8Array(e[0]),
                n = h(t, C);
            if (b[v] = n.length & 255, b[v + 1] = n.length >> 8 & 255, v += p, b.set(n, v), v += _, v += r("tweetnacl-sealedbox-js").overheadLength, n.length !== _ + r("tweetnacl-sealedbox-js").overheadLength) throw new Error("encrypted key is the wrong length");
            var o = new Uint8Array(e[1]),
                a = o.slice(-f),
                i = o.slice(0, -f);
            return b.set(a, v), v += f, b.set(i, v), b
        }).catch(function(e) {
            throw e
        })
    }
    l.encrypt = C
}), 98)
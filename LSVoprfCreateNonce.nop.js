__d("LSVoprfCreateNonce.nop", ["LSSynchronousPromise", "XPlatReactCrypto"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 32,
        s = function(n, r) {
            var t = e,
                a = new Uint8Array(t);
            return o("XPlatReactCrypto").getRandomValues(a), o("LSSynchronousPromise").makeSynchronousPromise([a.buffer])
        };
    s.__nop_name__ = "LSVoprfCreateNonce", l.default = s
}), 98)
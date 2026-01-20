__d("LSGetBlobFromString.nop", ["CryptoLogger", "LSResult", "LSSynchronousPromise", "XPlatReactTextEncoder", "getErrorSafe"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = function(t, n, a) {
        var e = new(o("XPlatReactTextEncoder")).TextEncoder;
        try {
            var i = e.encode(a).buffer;
            return o("LSSynchronousPromise").makeSynchronousPromise(r("LSResult")(i))
        } catch (e) {
            var l = r("getErrorSafe")(e),
                s = o("CryptoLogger").CryptoLogger("get_blob_from_string");
            throw s.catching(l).mustfix(l.message), l
        }
    };
    e.__nop_name__ = "LSGetBlobFromString", l.default = e
}), 98)
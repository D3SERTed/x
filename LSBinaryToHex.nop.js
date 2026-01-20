__d("LSBinaryToHex.nop", ["LSResult", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = function(o, a, i) {
        var t = Array.from(new Uint8Array(i)),
            l = t.map(function(e) {
                return e.toString(16).padStart(2, "0")
            }),
            s = l.join("").toUpperCase();
        return (e || (e = n("Promise"))).resolve(r("LSResult")(s))
    };
    s.__nop_name__ = "LSBinaryToHex", l.default = s
}), 98)
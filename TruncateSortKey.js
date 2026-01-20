__d("TruncateSortKey", ["CryptoLogger", "LSResult", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = o("CryptoLogger").CryptoLogger("truncate_sort_key");

    function u(t) {
        if (t.byteLength !== 8) throw s.mustfixThrow("Bad length on sort key for truncation");
        var o = new Uint8Array(t),
            a = o.subarray(0, 2);
        if (a.some(function(e) {
                return e !== 0
            })) throw s.mustfixThrow("Bad prefix on sort key for truncation");
        return (e || (e = n("Promise"))).resolve(r("LSResult")(t.slice(2)))
    }
    l.TruncateSortKey = u
}), 98)
__d("GetBlobFromInt64BE", ["I64", "LSResult", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(t) {
        var a = new Uint8Array(8);
        return a.reduceRight(function(e, t, n) {
            var r = (s || (s = o("I64"))).to_int32(s.mod_(e, s.of_string("256")));
            return a[n] = r, s.div(e, s.of_string("256"))
        }, t), (e || (e = n("Promise"))).resolve(r("LSResult")(a.buffer))
    }
    l.GetBlobFromInt64BE = u
}), 98)
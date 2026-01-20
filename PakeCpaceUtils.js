__d("PakeCpaceUtils", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        return e.buffer.slice(e.byteOffset, e.byteLength + e.byteOffset)
    }

    function l(e, t) {
        var n = new e.VectorInt;
        return t.forEach(function(e) {
            n.push_back(e)
        }), n
    }
    i.typedArrayToBuffer = e, i.uint8ArrayToVectorInt = l
}), 66)
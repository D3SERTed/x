__d("igGetDataID", ["igMapTypenameToRelayID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return typeof e == "string" || typeof e == "number"
    }

    function s(t, n) {
        var o = t.id,
            a = t.pk;
        return r("igMapTypenameToRelayID")(n, e(o) ? String(o) : null, e(a) ? String(a) : null, t)
    }
    l.default = s
}), 98)
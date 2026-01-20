__d("createRelayIGNetwork", ["createRelayFBNetwork"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        throw new TypeError('"' + e + '" is read-only')
    }

    function s(e, t, n, o) {
        var a = r("createRelayFBNetwork")(e, n, null, o).execute,
            i = r("createRelayFBNetwork")(t, n, null, o).execute;
        return {
            execute: function(t, n, r, o, l) {
                var e = t.metadata.is_distillery,
                    s = e === !0 ? i : a;
                return s(t, n, r, o, l)
            }
        }
    }
    l.default = s
}), 98)
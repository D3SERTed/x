__d("IIGDAPI", ["MAWBridge"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return function() {
            for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
            return o("MAWBridge").getBridge().sendAndReceive("backend", "igdapi", {
                args: n,
                type: e
            }).then(function() {})
        }
    }
    l.makeBridgedApi = e
}), 98)
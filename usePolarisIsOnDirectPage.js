__d("usePolarisIsOnDirectPage", ["useTopMostRouteCometEntityKey"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "direct",
        s = "direct_old";

    function u() {
        var t = r("useTopMostRouteCometEntityKey")(),
            n = t == null ? void 0 : t.entity_type;
        return n === e || n === s
    }
    l.default = u
}), 98)
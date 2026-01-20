__d("usePolarisQueryStore", ["PolarisQueryContext", "err", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useContext;

    function u() {
        var e = s(r("PolarisQueryContext"));
        if (e == null) throw r("err")("PolarisQueryStore context not found");
        return e
    }
    l.default = u
}), 98)
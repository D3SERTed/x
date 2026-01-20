__d("polarisDebounce", ["PolarisEventLoop", "polarisDebounceCore"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e = r("PolarisEventLoop")).setTimeout.bind(e),
        u = e.clearTimeout.bind(e);

    function c(e, t, n) {
        return r("polarisDebounceCore")(e, t, n, s, u)
    }
    l.default = c
}), 98)
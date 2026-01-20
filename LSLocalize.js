__d("LSLocalize", ["I64", "LSLocalizedStrings", "LSLocalizedStringsV2", "LSSynchronousPromise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("LSLocalizedStringsV2");

    function u(e) {
        s = e
    }

    function c(t, n) {
        var r = (e || (e = o("I64"))).to_string(t),
            a = function(t) {
                return n && n[t] || ""
            };
        return s(r, a).toString()
    }

    function d(t, n) {
        var a = (e || (e = o("I64"))).to_string(t),
            i = function(t) {
                return n && n[t] || ""
            };
        return r("LSLocalizedStrings")(a, i).toString()
    }

    function m(e, t) {
        return o("LSSynchronousPromise").makeSynchronousPromise(d(e, t))
    }

    function p(e, t) {
        return o("LSSynchronousPromise").makeSynchronousPromise(c(e, t))
    }
    l.setStringFactoryV2_TEST_ONLY = u, l.localizeV1Async = m, l.localizeV2Async = p
}), 98)
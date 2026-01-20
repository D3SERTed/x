__d("MWLSContactTypeExactUtils", ["I64", "LSContactTypeExact", "LSIntEnum"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(t) {
        return (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(r("LSContactTypeExact").IG_USER)) || (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(r("LSContactTypeExact").IG_BUSINESS_USER)) ? !0 : (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(r("LSContactTypeExact").IG_CREATOR_USER))
    }
    l.isIgContact = u
}), 98)
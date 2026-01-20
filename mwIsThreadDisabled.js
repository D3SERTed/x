__d("mwIsThreadDisabled", ["I64", "LSIntEnum", "MessengerThreadTakedownState"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(t, n) {
        return n != null && (e || (e = o("I64"))).equal(n, (s || (s = o("LSIntEnum"))).ofNumber(1)) ? !0 : t != null && ((e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(r("MessengerThreadTakedownState").TAKEN_DOWN)) || (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(r("MessengerThreadTakedownState").GEO_BLOCKED)))
    }
    l.default = u
}), 98)
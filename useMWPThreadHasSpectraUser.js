__d("useMWPThreadHasSpectraUser", ["I64", "LSContactTypeExact", "LSIntEnum", "ReQL", "ReQLSuspense", "gkx", "useReStore"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;

    function c(t) {
        var n = (u || (u = r("useReStore")))(),
            a = o("ReQLSuspense").useFirst(function() {
                return o("ReQL").mergeJoin(o("ReQL").fromTableAscending(n.tables.participants).getKeyRange(t), o("ReQL").fromTableAscending(n.tables.contacts)).filter(function(t) {
                    var n = t[0],
                        a = t[1];
                    return (e || (e = o("I64"))).equal(a.contactTypeExact, (s || (s = o("LSIntEnum"))).ofNumber(r("LSContactTypeExact").MESSENGER_SPECTRA))
                })
            }, [n, t], i.id + ":32");
        return a != null && r("gkx")("18988")
    }
    l.default = c
}), 98)
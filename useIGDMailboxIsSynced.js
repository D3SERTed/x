__d("useIGDMailboxIsSynced", ["I64", "LSIntEnum", "ReQL", "ReQLSuspense", "react-compiler-runtime", "useReStore"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;

    function c() {
        var t = o("react-compiler-runtime").c(6),
            n = (u || (u = r("useReStore")))(),
            a;
        t[0] !== n.tables.sync_groups ? (a = function() {
            return o("ReQL").fromTableAscending(n.tables.sync_groups).getKeyRange((e || (e = o("LSIntEnum"))).ofNumber(1))
        }, t[0] = n.tables.sync_groups, t[1] = a) : a = t[1];
        var l;
        t[2] !== n ? (l = [n], t[2] = n, t[3] = l) : l = t[3];
        var c = o("ReQLSuspense").useFirst(a, l, i.id + ":27"),
            d;
        return t[4] !== c ? (d = c != null && (s || (s = o("I64"))).equal(c.syncStatus, (e || (e = o("LSIntEnum"))).ofNumber(2)), t[4] = c, t[5] = d) : d = t[5], d
    }
    l.default = c
}), 98)
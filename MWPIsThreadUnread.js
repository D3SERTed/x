__d("MWPIsThreadUnread", ["I64", "ReQL", "ReQLSuspense", "mwCMIsCMSubthread", "mwIsThreadDisabled", "useMWPThreadHasSpectraUser", "useReStore"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(e) {
        return r("mwIsThreadDisabled")(e.takedownState) || r("mwCMIsCMSubthread")(e.threadType) && (s || (s = o("I64"))).equal(e.lastReadWatermarkTimestampMs, (s || (s = o("I64"))).zero) ? !1 : (s || (s = o("I64"))).compare(e.lastActivityTimestampMs, e.lastReadWatermarkTimestampMs) > 0
    }

    function c(t) {
        var n, a = (e || (e = r("useReStore")))(),
            l = r("useMWPThreadHasSpectraUser")(t),
            s = (n = o("ReQLSuspense").useFirst(function() {
                return o("ReQL").fromTableAscending(a.tables.threads, ["takedownState", "threadType", "lastReadWatermarkTimestampMs", "lastActivityTimestampMs", "threadKey"]).getKeyRange(t).map(u)
            }, [a.tables.threads, t], i.id + ":60")) != null ? n : !1;
        return s && !l
    }
    l.isThreadUnread = u, l.useIsThreadUnread = c
}), 98)
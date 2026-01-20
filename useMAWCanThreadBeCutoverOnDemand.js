__d("useMAWCanThreadBeCutoverOnDemand", ["LSContactBitOffset", "LSMessagingThreadTypeUtil", "MAWThreadCutover", "ReQL", "ReQLSuspense", "useReStore"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t) {
        var n, a, l = (e || (e = r("useReStore")))(),
            s = o("ReQLSuspense").useFirst(function() {
                return t != null ? o("ReQL").fromTableAscending(l.tables.contacts, o("LSContactBitOffset").contactCapabilityFields).getKeyRange(t) : o("ReQL").empty()
            }, [l, t], i.id + ":34"),
            u = s != null && o("LSContactBitOffset").has(76, s),
            c = o("ReQLSuspense").useFirst(function() {
                return t != null ? o("ReQL").fromTableAscending(l.tables.threads, ["threadType"]).getKeyRange(t) : o("ReQL").empty()
            }, [l, t], i.id + ":53"),
            d = c ? o("LSMessagingThreadTypeUtil").isOpenOneToOne(c.threadType) : !1,
            m = ((n = (a = o("ReQLSuspense").useFirst(function() {
                return t != null ? o("ReQL").fromTableAscending(l.tables.messages_ranges_v2__generated, ["minMessageId"]).getKeyRange(t) : o("ReQL").empty()
            }, [l, t], i.id + ":67")) == null ? void 0 : a.minMessageId) != null ? n : "") === "",
            p = o("MAWThreadCutover").useIsCutoverOpenThread(t),
            _ = o("MAWThreadCutover").useIsCutoverSecureThread(t),
            f = p || _;
        return u && d && !m && !f
    }
    l.default = s
}), 98)
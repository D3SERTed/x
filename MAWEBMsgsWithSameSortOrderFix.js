__d("MAWEBMsgsWithSameSortOrderFix", ["MAWMessagesCompare", "MAWMessagesDirection", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n;
        if (t == null) return e;
        var o = (n = r("qex")._("23")) != null ? n : 0;
        return e + o
    }

    function s(e) {
        var t = e.direction,
            n = e.includeReferenceExternalId,
            a = e.msgCount,
            i = e.referenceExternalId,
            l = e.sourceMsgs;
        if (!r("qex")._("18")) return l;
        var s = d(l, t),
            p = o("MAWMessagesCompare").getSortComparisonFunctionForDirection(s),
            _ = l.toSorted(p),
            f = _.findIndex(function(e) {
                return e.externalId === i
            });
        if (m({
                fetchDirection: t,
                msgsDirection: s
            })) return f = u({
            includeReferenceExternalId: n,
            referenceMsgIndex: f
        }), _.slice(f, f + a);
        f = c({
            includeReferenceExternalId: n,
            msgsCount: _.length,
            referenceMsgIndex: f
        });
        var g = Math.max(0, f - a + 1);
        return _.slice(g, f + 1)
    }

    function u(e) {
        var t = e.includeReferenceExternalId,
            n = e.referenceMsgIndex;
        return n === -1 ? 0 : t ? n : n + 1
    }

    function c(e) {
        var t = e.includeReferenceExternalId,
            n = e.msgsCount,
            r = e.referenceMsgIndex;
        return r === -1 ? n - 1 : t ? r : r - 1
    }

    function d(e, t) {
        var n, r, a = (n = e.find(function(e) {
                return e.sortOrderMs != null
            })) == null ? void 0 : n.sortOrderMs,
            i = (r = e.findLast(function(e) {
                return e.sortOrderMs != null
            })) == null ? void 0 : r.sortOrderMs;
        return a == null || i == null ? o("MAWMessagesDirection").translateMawDirectionToMwpDirection(t) : a >= i ? "desc" : "asc"
    }

    function m(e) {
        var t = e.fetchDirection,
            n = e.msgsDirection;
        return t === "before" && n === "desc" || t === "after" && n === "asc"
    }
    l.overFetchEBMsgsIfNeeded = e, l.fixEBMessagesPagination = s
}), 98)
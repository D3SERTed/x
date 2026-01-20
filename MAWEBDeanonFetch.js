__d("MAWEBDeanonFetch", ["EBMessageMetadataQuery", "FBLogger", "MAWEBMsgsWithSameSortOrderFix", "WAJids", "WAResultOrError", "asyncToGeneratorRuntime", "getErrorSafe"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return s.apply(this, arguments)
    }

    function s() {
        return s = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            var t = e.chatJid,
                n = e.count,
                a = e.direction,
                i = e.includeReferenceTimestamp,
                l = e.referenceExternalId,
                s = e.referenceTimestampMs,
                u = e.sortFn;
            try {
                var c = o("MAWEBMsgsWithSameSortOrderFix").overFetchEBMsgsIfNeeded(n, l),
                    d = yield o("EBMessageMetadataQuery").messageMetadataQueryForMainThreadMAWDeanon({
                        direction: a,
                        includeAnonymizedMessages: !1,
                        numberOfMessages: c,
                        referenceTimestamp: s,
                        threadId: o("WAJids").threadIdForChatJid(t)
                    });
                if (d.success === !1) return o("WAResultOrError").DEPRECATED_makeError("error", d.payload);
                var m = d.value.messages,
                    p = m.reduce(function(e, t) {
                        var n = t.offlineThreadingId,
                            r = t.sortOrderMs;
                        if (n == null || r == null) return e;
                        var o = Number(r);
                        return i !== !0 && o === s || e.push({
                            externalId: n,
                            msgType: "unknown-deanon",
                            sortOrderMs: o
                        }), e
                    }, []),
                    _ = o("MAWEBMsgsWithSameSortOrderFix").fixEBMessagesPagination({
                        direction: a,
                        includeReferenceExternalId: i,
                        msgCount: n,
                        referenceExternalId: l,
                        sourceMsgs: p
                    }),
                    f = u == null ? _ : _.sort(u);
                return o("WAResultOrError").makeResult(f)
            } catch (e) {
                var g = r("getErrorSafe")(e);
                return r("FBLogger")("messenger_web_missing_messages").catching(g).mustfix("Deanon GraphQL fails with error"), o("WAResultOrError").DEPRECATED_makeError("request-error", g)
            }
        }), s.apply(this, arguments)
    }
    l.fetchMessagesMetadataFromEBDeanon = e
}), 98)
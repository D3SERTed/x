__d("MAWMessagesPaginationUtils", ["FBLogger", "MAWFetchExternalIdUsingCache", "MAWMessagesDirection", "Promise", "WAStanzaUtils", "asyncToGeneratorRuntime", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e, t) {
        var n = o("MAWMessagesDirection").getRangeMsgIdForDirection(e, t);
        return c(n)
    }

    function u(e) {
        r("qex")._("18") && e.forEach(function(e) {
            return o("MAWFetchExternalIdUsingCache").populateExternalIdCache(e.msgId.toString(), o("WAStanzaUtils").toStanzaId(e.externalId))
        })
    }

    function c(e) {
        return d.apply(this, arguments)
    }

    function d() {
        return d = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            if (e == null || e === "" || !r("qex")._("18")) return null;
            var t = yield o("MAWFetchExternalIdUsingCache").fetchExternalIdUsingCache(e);
            return t == null && r("FBLogger")("messenger_web").mustfix("[MAWMessagesPaginationUtils] getExternalIdByMsgId for msgId: %s returned null", e), t
        }), d.apply(this, arguments)
    }

    function m(t, r, o) {
        return t === r ? (e || (e = n("Promise"))).resolve(o) : p(r)
    }

    function p(e) {
        return _.apply(this, arguments)
    }

    function _() {
        return _ = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            if (!r("qex")._("18")) return {
                maxExternalId: null,
                minExternalId: null
            };
            var t = yield c(e.minMessageId), n = yield c(e.maxMessageId);
            return {
                maxExternalId: n == null ? void 0 : n.toString(),
                minExternalId: t == null ? void 0 : t.toString()
            }
        }), _.apply(this, arguments)
    }
    l.getRangeExternalIdForDirection = s, l.populateExternalIdCache = u, l.getExternalIdByMsgId = c, l.getMessagesRangesV2ExternalIdsIfChanged = m, l.getMessagesRangesV2ExternalIds = p
}), 98)
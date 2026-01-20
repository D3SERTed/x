__d("QuickPromotionSupportIGSchemaBatchFetchQuery", ["CometRelay", "PolarisRelayEnvironment", "QuickPromotionNuxID", "QuickPromotionSupportIGSchemaBatchFetchQuery.graphql", "enumUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, a) {
        var i = e !== void 0 ? e : e = n("QuickPromotionSupportIGSchemaBatchFetchQuery.graphql"),
            l = t.map(function(e) {
                return o("enumUtils").enumValueToKey(Number(e), r("QuickPromotionNuxID"))
            }).filter(Boolean);
        return o("CometRelay").fetchQuery(r("PolarisRelayEnvironment"), i, {
            scale: window.devicePixelRatio,
            surface_nux_ids: l,
            trigger_context: a ? {
                context_data_tuples: Object.keys(a).map(function(e) {
                    return {
                        context_key: e,
                        context_value: String(a[e])
                    }
                })
            } : void 0
        }).toPromise().then(function(e) {
            var t = [];
            e == null || e.ig_quick_promotion_batch_fetch_root.forEach(function(e) {
                t.push({
                    data: {
                        viewer: e != null ? e : {}
                    },
                    surface: r("QuickPromotionNuxID")[String(e.surface_nux_id)]
                })
            });
            var n = JSON.parse(JSON.stringify(t)),
                o = {
                    client_cache_ttl_in_sec: 7200,
                    qp_data: n,
                    request_status: "SUCCESS"
                };
            return o
        })
    }
    l.fetchBatchQuickPromotionsIGWWWMigration = s
}), 98)
__d("PolarisQPActions", ["FBLogger", "PolarisInstajax", "PolarisQPConstants", "QuickPromotionSupportIGSchemaBatchFetchQuery", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        return function(a) {
            return a({
                slot: e,
                surfaceParams: t,
                type: "FETCH_QP_REQUESTED"
            }), o("QuickPromotionSupportIGSchemaBatchFetchQuery").fetchBatchQuickPromotionsIGWWWMigration(t, n).then(function(n) {
                if (!n || !n.qp_data) {
                    a({
                        slot: e,
                        surfaceParams: t,
                        type: "FETCH_QP_FAILED"
                    });
                    return
                }
                var i = {};
                n.qp_data.forEach(function(e) {
                    var t = e.data;
                    i[e.surface] = t ? r("nullthrows")(t.viewer.eligible_promotions.edges.filter(function(t) {
                        return e.surface === parseInt(o("PolarisQPConstants").SURFACES.PAGE_TOP, 10) ? t.node.bloks_view_v2 !== null : !0
                    }).map(function(t) {
                        t.node.bloks_view_v2 && (t.node.bloks_view_v2.component.bundle.bloks_bundle_tree = JSON.parse(t.node.bloks_view_v2.component.bundle.bloks_bundle_tree));
                        var n = t.node.logging_data,
                            r = n ? JSON.parse(n) : void 0;
                        return babelHelpers.extends({}, t.node, {
                            logging_data: r,
                            surface_id: e.surface
                        })
                    })) : []
                }), a({
                    promotions: i,
                    slot: e,
                    type: "FETCH_QP_SUCCEEDED"
                })
            }, function(n) {
                a({
                    slot: e,
                    surfaceParams: t,
                    type: "FETCH_QP_FAILED"
                }), n instanceof o("PolarisInstajax").AjaxError || r("FBLogger")("ig_web").catching(n)
            })
        }
    }

    function s(e) {
        return {
            slot: e,
            type: "SET_QP_DISMISSED"
        }
    }
    l.fetchBatchQuickPromotionAction = e, l.dismissQP = s
}), 98)
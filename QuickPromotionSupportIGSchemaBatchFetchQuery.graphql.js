__d("QuickPromotionSupportIGSchemaBatchFetchQuery.graphql", ["QuickPromotionSupportIGSchemaBatchFetchQuery_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "scale"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "surface_nux_ids"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "trigger_context"
            }],
            t = [{
                kind: "Literal",
                name: "is_from_igwww",
                value: !0
            }, {
                kind: "Variable",
                name: "surface_nux_ids",
                variableName: "surface_nux_ids"
            }, {
                kind: "Variable",
                name: "trigger_context",
                variableName: "trigger_context"
            }],
            r = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "surface_nux_id",
                storageKey: null
            },
            o = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "client_ttl_seconds",
                storageKey: null
            },
            a = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_holdout",
                storageKey: null
            },
            i = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "log_eligibility_waterfall",
                storageKey: null
            },
            l = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            },
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "promotion_id",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "asset_url",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "mode",
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "name",
                storageKey: null
            },
            m = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "client_side_dry_run",
                storageKey: null
            },
            p = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "clause_type",
                storageKey: null
            },
            _ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "filter_type",
                storageKey: null
            },
            f = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "unknown_action",
                storageKey: null
            },
            g = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "required",
                storageKey: null
            },
            h = [d, g],
            y = {
                alias: null,
                args: null,
                concreteType: "QuickPromotionFilter",
                kind: "LinkedField",
                name: "filters",
                plural: !0,
                selections: [_, f, {
                    alias: null,
                    args: null,
                    concreteType: null,
                    kind: "LinkedField",
                    name: "value",
                    plural: !1,
                    selections: h,
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: null,
                    kind: "LinkedField",
                    name: "extra_datas",
                    plural: !0,
                    selections: h,
                    storageKey: null
                }],
                storageKey: null
            },
            C = {
                alias: null,
                args: null,
                concreteType: "QuickPromotionFilter",
                kind: "LinkedField",
                name: "filters",
                plural: !0,
                selections: [_, f],
                storageKey: null
            },
            b = {
                alias: null,
                args: null,
                concreteType: "BloksRootComponent",
                kind: "LinkedField",
                name: "bloks_view_v2",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "BloksComponent",
                    kind: "LinkedField",
                    name: "component",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "BloksBundle",
                        kind: "LinkedField",
                        name: "bundle",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "bloks_bundle_tree",
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            },
            v = [{
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text",
                storageKey: null
            }],
            S = {
                alias: null,
                args: null,
                concreteType: "TextWithEntities",
                kind: "LinkedField",
                name: "title",
                plural: !1,
                selections: v,
                storageKey: null
            },
            R = {
                alias: null,
                args: null,
                concreteType: "TextWithEntities",
                kind: "LinkedField",
                name: "content",
                plural: !1,
                selections: v,
                storageKey: null
            },
            L = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
                storageKey: null
            },
            E = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "limit",
                storageKey: null
            },
            k = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "dismiss_promotion",
                storageKey: null
            },
            I = [S, L, E, k],
            T = [{
                kind: "Variable",
                name: "scale",
                variableName: "scale"
            }],
            D = [{
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "uri",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "width",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "height",
                storageKey: null
            }],
            x = {
                alias: null,
                args: T,
                concreteType: "Image",
                kind: "LinkedField",
                name: "image",
                plural: !1,
                selections: D,
                storageKey: null
            },
            $ = {
                alias: null,
                args: T,
                concreteType: "Image",
                kind: "LinkedField",
                name: "dark_mode_image",
                plural: !1,
                selections: D,
                storageKey: null
            },
            P = {
                alias: null,
                args: null,
                concreteType: "XFBQPBulletListItem",
                kind: "LinkedField",
                name: "bullet_list",
                plural: !0,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "title",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "subtitle",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: "Image",
                    kind: "LinkedField",
                    name: "icon",
                    plural: !1,
                    selections: D,
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: "Image",
                    kind: "LinkedField",
                    name: "dark_icon",
                    plural: !1,
                    selections: D,
                    storageKey: null
                }],
                storageKey: null
            },
            N = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "__typename",
                storageKey: null
            },
            M = {
                alias: null,
                args: null,
                concreteType: "QPDiglossiaData",
                kind: "LinkedField",
                name: "diglossia_data",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "is_diglossia_enabled",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: "QPDiglossiaContentTranslations",
                    kind: "LinkedField",
                    name: "content_translations",
                    plural: !0,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "locale",
                        storageKey: null
                    }, S, R, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "primary_action_title",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "secondary_action_title",
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            },
            w = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_server_force_pass",
                storageKey: null
            },
            A = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_uncancelable",
                storageKey: null
            },
            F = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "encrypted_logging_data",
                storageKey: null
            },
            O = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "max_impressions",
                storageKey: null
            },
            B = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "triggers",
                storageKey: null
            },
            W = [N, d, g],
            q = {
                alias: null,
                args: null,
                concreteType: "QuickPromotionFilter",
                kind: "LinkedField",
                name: "filters",
                plural: !0,
                selections: [_, f, {
                    alias: null,
                    args: null,
                    concreteType: null,
                    kind: "LinkedField",
                    name: "value",
                    plural: !1,
                    selections: W,
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: null,
                    kind: "LinkedField",
                    name: "extra_datas",
                    plural: !0,
                    selections: W,
                    storageKey: null
                }],
                storageKey: null
            },
            U = [N, S, L, E, k];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "QuickPromotionSupportIGSchemaBatchFetchQuery",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "IGQuickPromotionSurface",
                    kind: "LinkedField",
                    name: "ig_quick_promotion_batch_fetch_root",
                    plural: !0,
                    selections: [r, {
                        alias: null,
                        args: null,
                        concreteType: "IGQuickPromotionSurfaceEligiblePromotionsConnection",
                        kind: "LinkedField",
                        name: "eligible_promotions",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            concreteType: "IGQuickPromotionSurfaceEligiblePromotionsEdge",
                            kind: "LinkedField",
                            name: "edges",
                            plural: !0,
                            selections: [o, a, i, {
                                alias: null,
                                args: null,
                                concreteType: null,
                                kind: "LinkedField",
                                name: "node",
                                plural: !1,
                                selections: [l, s, {
                                    alias: null,
                                    args: null,
                                    concreteType: "QuickPromotionAnimation",
                                    kind: "LinkedField",
                                    name: "animations",
                                    plural: !0,
                                    selections: [u, c, d],
                                    storageKey: null
                                }, m, {
                                    alias: null,
                                    args: null,
                                    concreteType: "QuickPromotionFilterClause",
                                    kind: "LinkedField",
                                    name: "contextual_filters",
                                    plural: !1,
                                    selections: [p, y, {
                                        alias: null,
                                        args: null,
                                        concreteType: "QuickPromotionFilterClause",
                                        kind: "LinkedField",
                                        name: "clauses",
                                        plural: !0,
                                        selections: [p, C, {
                                            alias: null,
                                            args: null,
                                            concreteType: "QuickPromotionFilterClause",
                                            kind: "LinkedField",
                                            name: "clauses",
                                            plural: !0,
                                            selections: [p, y],
                                            storageKey: null
                                        }],
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, b, {
                                    alias: null,
                                    args: null,
                                    concreteType: null,
                                    kind: "LinkedField",
                                    name: "creatives",
                                    plural: !0,
                                    selections: [S, R, {
                                        alias: null,
                                        args: null,
                                        concreteType: null,
                                        kind: "LinkedField",
                                        name: "primary_action",
                                        plural: !1,
                                        selections: I,
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: null,
                                        kind: "LinkedField",
                                        name: "secondary_action",
                                        plural: !1,
                                        selections: I,
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: null,
                                        kind: "LinkedField",
                                        name: "dismiss_action",
                                        plural: !1,
                                        selections: I,
                                        storageKey: null
                                    }, x, $, P, N],
                                    storageKey: null
                                }, M, w, A, F, O, {
                                    alias: null,
                                    args: null,
                                    concreteType: "QuickPromotionTemplate",
                                    kind: "LinkedField",
                                    name: "template",
                                    plural: !1,
                                    selections: [d, {
                                        alias: null,
                                        args: null,
                                        concreteType: null,
                                        kind: "LinkedField",
                                        name: "parameters",
                                        plural: !0,
                                        selections: h,
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, B],
                                storageKey: null
                            }],
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "QuickPromotionSupportIGSchemaBatchFetchQuery",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "IGQuickPromotionSurface",
                    kind: "LinkedField",
                    name: "ig_quick_promotion_batch_fetch_root",
                    plural: !0,
                    selections: [r, {
                        alias: null,
                        args: null,
                        concreteType: "IGQuickPromotionSurfaceEligiblePromotionsConnection",
                        kind: "LinkedField",
                        name: "eligible_promotions",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            concreteType: "IGQuickPromotionSurfaceEligiblePromotionsEdge",
                            kind: "LinkedField",
                            name: "edges",
                            plural: !0,
                            selections: [o, a, i, {
                                alias: null,
                                args: null,
                                concreteType: null,
                                kind: "LinkedField",
                                name: "node",
                                plural: !1,
                                selections: [N, l, s, {
                                    alias: null,
                                    args: null,
                                    concreteType: "QuickPromotionAnimation",
                                    kind: "LinkedField",
                                    name: "animations",
                                    plural: !0,
                                    selections: [u, c, d, l],
                                    storageKey: null
                                }, m, {
                                    alias: null,
                                    args: null,
                                    concreteType: "QuickPromotionFilterClause",
                                    kind: "LinkedField",
                                    name: "contextual_filters",
                                    plural: !1,
                                    selections: [p, q, {
                                        alias: null,
                                        args: null,
                                        concreteType: "QuickPromotionFilterClause",
                                        kind: "LinkedField",
                                        name: "clauses",
                                        plural: !0,
                                        selections: [p, C, {
                                            alias: null,
                                            args: null,
                                            concreteType: "QuickPromotionFilterClause",
                                            kind: "LinkedField",
                                            name: "clauses",
                                            plural: !0,
                                            selections: [p, q],
                                            storageKey: null
                                        }],
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, b, {
                                    alias: null,
                                    args: null,
                                    concreteType: null,
                                    kind: "LinkedField",
                                    name: "creatives",
                                    plural: !0,
                                    selections: [S, R, {
                                        alias: null,
                                        args: null,
                                        concreteType: null,
                                        kind: "LinkedField",
                                        name: "primary_action",
                                        plural: !1,
                                        selections: U,
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: null,
                                        kind: "LinkedField",
                                        name: "secondary_action",
                                        plural: !1,
                                        selections: U,
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: null,
                                        kind: "LinkedField",
                                        name: "dismiss_action",
                                        plural: !1,
                                        selections: U,
                                        storageKey: null
                                    }, x, $, P, N],
                                    storageKey: null
                                }, M, w, A, F, O, {
                                    alias: null,
                                    args: null,
                                    concreteType: "QuickPromotionTemplate",
                                    kind: "LinkedField",
                                    name: "template",
                                    plural: !1,
                                    selections: [d, {
                                        alias: null,
                                        args: null,
                                        concreteType: null,
                                        kind: "LinkedField",
                                        name: "parameters",
                                        plural: !0,
                                        selections: W,
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, B],
                                storageKey: null
                            }],
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: n("QuickPromotionSupportIGSchemaBatchFetchQuery_instagramRelayOperation"),
                metadata: {},
                name: "QuickPromotionSupportIGSchemaBatchFetchQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)
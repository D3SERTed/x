__d("usePolarisAdToolsPartnerContentAvailableQuery.graphql", ["relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "count"
            },
            t = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "media_product_type"
            },
            n = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "query_params"
            },
            r = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "show_only_partner_content"
            },
            o = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "timeframe"
            },
            a = [{
                kind: "Variable",
                name: "query_params",
                variableName: "query_params"
            }],
            i = [{
                fields: [{
                    kind: "Variable",
                    name: "show_only_partner_content",
                    variableName: "show_only_partner_content"
                }],
                kind: "ObjectValue",
                name: "filter_options"
            }, {
                kind: "Variable",
                name: "first",
                variableName: "count"
            }, {
                kind: "Variable",
                name: "media_product_type",
                variableName: "media_product_type"
            }, {
                kind: "Variable",
                name: "timeframe",
                variableName: "timeframe"
            }],
            l = {
                alias: null,
                args: null,
                concreteType: "XFBImage",
                kind: "LinkedField",
                name: "image",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "uri",
                    storageKey: null
                }],
                storageKey: null
            },
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: [e, t, n, r, o],
                kind: "Fragment",
                metadata: null,
                name: "usePolarisAdToolsPartnerContentAvailableQuery",
                selections: [{
                    alias: "user",
                    args: a,
                    concreteType: null,
                    kind: "LinkedField",
                    name: "xfb_shadow_bizlink_instagram_user",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XFBInstagramBusinessManager",
                        kind: "LinkedField",
                        name: "business_manager",
                        plural: !1,
                        selections: [{
                            alias: "medias",
                            args: i,
                            concreteType: "XFBInstagramBusinessManagerInsightsMediaConnection",
                            kind: "LinkedField",
                            name: "insights_media",
                            plural: !1,
                            selections: [{
                                alias: null,
                                args: null,
                                concreteType: "XFBInstagramBusinessManagerInsightsMediaEdge",
                                kind: "LinkedField",
                                name: "edges",
                                plural: !0,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    concreteType: "XFBInstagramMediaV2",
                                    kind: "LinkedField",
                                    name: "node",
                                    plural: !1,
                                    selections: [l],
                                    storageKey: null
                                }],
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
                argumentDefinitions: [t, n, o, e, r],
                kind: "Operation",
                name: "usePolarisAdToolsPartnerContentAvailableQuery",
                selections: [{
                    alias: "user",
                    args: a,
                    concreteType: null,
                    kind: "LinkedField",
                    name: "xfb_shadow_bizlink_instagram_user",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "__typename",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XFBInstagramBusinessManager",
                        kind: "LinkedField",
                        name: "business_manager",
                        plural: !1,
                        selections: [{
                            alias: "medias",
                            args: i,
                            concreteType: "XFBInstagramBusinessManagerInsightsMediaConnection",
                            kind: "LinkedField",
                            name: "insights_media",
                            plural: !1,
                            selections: [{
                                alias: null,
                                args: null,
                                concreteType: "XFBInstagramBusinessManagerInsightsMediaEdge",
                                kind: "LinkedField",
                                name: "edges",
                                plural: !0,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    concreteType: "XFBInstagramMediaV2",
                                    kind: "LinkedField",
                                    name: "node",
                                    plural: !1,
                                    selections: [l, s],
                                    storageKey: null
                                }],
                                storageKey: null
                            }],
                            storageKey: null
                        }],
                        storageKey: null
                    }, {
                        kind: "InlineFragment",
                        selections: [s],
                        type: "XFBInstagramUserV2",
                        abstractKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: "24440580295585147",
                metadata: {},
                name: "usePolarisAdToolsPartnerContentAvailableQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)
__d("usePolarisAdToolsRecentPostSuggestionQuery.graphql", ["usePolarisAdToolsRecentPostSuggestionQuery_instagramRelayOperation", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "request_data"
            }],
            t = [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "request_data",
                    variableName: "request_data"
                }],
                concreteType: "XDTFetchSuggestionsResponse",
                kind: "LinkedField",
                name: "xdt_ads_ads_manager_fetch_suggestions",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTSuggestedPromotion",
                    kind: "LinkedField",
                    name: "suggestions",
                    plural: !0,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "thumbnail_url",
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "usePolarisAdToolsRecentPostSuggestionQuery",
                selections: t,
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "usePolarisAdToolsRecentPostSuggestionQuery",
                selections: t
            },
            params: {
                id: n("usePolarisAdToolsRecentPostSuggestionQuery_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_ads_ads_manager_fetch_suggestions"]
                },
                name: "usePolarisAdToolsRecentPostSuggestionQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)
__d("PolarisSeoCrawlingPoolRootQuery.graphql", ["PolarisSeoCrawlingPoolRootQuery_instagramRelayOperation", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
            defaultValue: null,
            kind: "LocalArgument",
            name: "caller"
        }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisSeoCrawlingPoolRootQuery",
                selections: [{
                    args: null,
                    kind: "FragmentSpread",
                    name: "PolarisFooterSEOCrawlingPoolFragment_data"
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisSeoCrawlingPoolRootQuery",
                selections: [{
                    alias: null,
                    args: [{
                        kind: "Variable",
                        name: "caller",
                        variableName: "caller"
                    }],
                    concreteType: "XFBSEOCrawlingPoolResult",
                    kind: "LinkedField",
                    name: "xfb_seo_crawling_pool",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "link_string",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "url",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "xsite_fb_url",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "xsite_fb_url_link_string",
                        storageKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: n("PolarisSeoCrawlingPoolRootQuery_instagramRelayOperation"),
                metadata: {},
                name: "PolarisSeoCrawlingPoolRootQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)
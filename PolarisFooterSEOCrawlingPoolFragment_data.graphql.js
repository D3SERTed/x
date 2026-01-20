__d("PolarisFooterSEOCrawlingPoolFragment_data.graphql", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        argumentDefinitions: [{
            kind: "RootArgument",
            name: "caller"
        }],
        kind: "Fragment",
        metadata: null,
        name: "PolarisFooterSEOCrawlingPoolFragment_data",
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
        }],
        type: "Query",
        abstractKey: null
    };
    a.exports = e
}), null)
__d("usePolarisCentralizedUpsellStateQuery.graphql", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
            alias: null,
            args: null,
            concreteType: "XDTViewer",
            kind: "LinkedField",
            name: "xdt_viewer",
            plural: !1,
            selections: [{
                kind: "ClientExtension",
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "PolarisCentralizedUpsell",
                    kind: "LinkedField",
                    name: "logged_out_upsell",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "last_viewed_owner",
                        storageKey: null
                    }],
                    storageKey: null
                }]
            }],
            storageKey: null
        }];
        return {
            fragment: {
                argumentDefinitions: [],
                kind: "Fragment",
                metadata: null,
                name: "usePolarisCentralizedUpsellStateQuery",
                selections: e,
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: [],
                kind: "Operation",
                name: "usePolarisCentralizedUpsellStateQuery",
                selections: e
            },
            params: {
                cacheID: "e4db046ba80e3bb92ce7146811f40f6c",
                id: null,
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_viewer"]
                },
                name: "usePolarisCentralizedUpsellStateQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)
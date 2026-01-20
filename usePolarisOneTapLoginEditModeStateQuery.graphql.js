__d("usePolarisOneTapLoginEditModeStateQuery.graphql", [], (function(t, n, r, o, a, i) {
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
                    concreteType: "PolarisOneTapLogin",
                    kind: "LinkedField",
                    name: "one_tap_login",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "edit_mode",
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
                name: "usePolarisOneTapLoginEditModeStateQuery",
                selections: e,
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: [],
                kind: "Operation",
                name: "usePolarisOneTapLoginEditModeStateQuery",
                selections: e
            },
            params: {
                cacheID: "fded0f553435868ea14676d1156763b5",
                id: null,
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_viewer"]
                },
                name: "usePolarisOneTapLoginEditModeStateQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)
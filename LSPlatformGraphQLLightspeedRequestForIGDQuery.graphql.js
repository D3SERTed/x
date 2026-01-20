__d("LSPlatformGraphQLLightspeedRequestForIGDQuery.graphql", ["relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "deviceId"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "requestId"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "requestPayload"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "requestType"
            }],
            t = [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "device_id",
                    variableName: "deviceId"
                }, {
                    kind: "Variable",
                    name: "request_id",
                    variableName: "requestId"
                }, {
                    kind: "Variable",
                    name: "request_payload",
                    variableName: "requestPayload"
                }, {
                    kind: "Variable",
                    name: "request_type",
                    variableName: "requestType"
                }],
                concreteType: "LightspeedWebResponse",
                kind: "LinkedField",
                name: "lightspeed_web_request_for_igd",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "payload",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: "LightspeedWebRequestDependency",
                    kind: "LinkedField",
                    name: "dependencies",
                    plural: !0,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "name",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "value",
                        storageKey: null
                    }],
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "experiments",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "target",
                    storageKey: null
                }],
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "LSPlatformGraphQLLightspeedRequestForIGDQuery",
                selections: t,
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "LSPlatformGraphQLLightspeedRequestForIGDQuery",
                selections: t
            },
            params: {
                id: "9859601450795492",
                metadata: {},
                name: "LSPlatformGraphQLLightspeedRequestForIGDQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)
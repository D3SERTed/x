__d("fetchPolarisLoggedOutExperimentQuery.graphql", ["fetchPolarisLoggedOutExperimentQuery_instagramRelayOperation", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "checks"
            }],
            t = [{
                kind: "Variable",
                name: "checks",
                variableName: "checks"
            }],
            r = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            },
            o = {
                alias: null,
                args: null,
                concreteType: "XIGWebExperimentCheckQEParam",
                kind: "LinkedField",
                name: "param",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "type",
                    storageKey: null
                }],
                storageKey: null
            },
            a = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "value",
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "fetchPolarisLoggedOutExperimentQuery",
                selections: [{
                    alias: "experiments",
                    args: t,
                    concreteType: "XIGWebExperimentCheckResult",
                    kind: "LinkedField",
                    name: "xig_web_experiments",
                    plural: !0,
                    selections: [{
                        kind: "RequiredField",
                        field: r,
                        action: "THROW"
                    }, o, a],
                    storageKey: null
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "fetchPolarisLoggedOutExperimentQuery",
                selections: [{
                    alias: "experiments",
                    args: t,
                    concreteType: "XIGWebExperimentCheckResult",
                    kind: "LinkedField",
                    name: "xig_web_experiments",
                    plural: !0,
                    selections: [r, o, a],
                    storageKey: null
                }]
            },
            params: {
                id: n("fetchPolarisLoggedOutExperimentQuery_instagramRelayOperation"),
                metadata: {},
                name: "fetchPolarisLoggedOutExperimentQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)
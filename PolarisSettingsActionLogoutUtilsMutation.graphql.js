__d("PolarisSettingsActionLogoutUtilsMutation.graphql", ["PolarisSettingsActionLogoutUtilsMutation_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "userId"
            }],
            t = [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "igid",
                    variableName: "userId"
                }],
                concreteType: "Viewer",
                kind: "LinkedField",
                name: "ig_remove_sso",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "__typename",
                    storageKey: null
                }],
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisSettingsActionLogoutUtilsMutation",
                selections: t,
                type: "Mutation",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisSettingsActionLogoutUtilsMutation",
                selections: t
            },
            params: {
                id: n("PolarisSettingsActionLogoutUtilsMutation_instagramRelayOperation"),
                metadata: {},
                name: "PolarisSettingsActionLogoutUtilsMutation",
                operationKind: "mutation",
                text: null
            }
        }
    })();
    a.exports = e
}), null)
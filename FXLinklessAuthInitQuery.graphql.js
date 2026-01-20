__d("FXLinklessAuthInitQuery.graphql", ["FXLinklessAuthInitQuery_facebookRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "extra_params"
            },
            t = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "flow"
            },
            r = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "target_account_type"
            },
            o = [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "extra_params",
                    variableName: "extra_params"
                }, {
                    kind: "Variable",
                    name: "flow",
                    variableName: "flow"
                }, {
                    kind: "Variable",
                    name: "target_account_type",
                    variableName: "target_account_type"
                }],
                concreteType: "FXLinklessAuthConfig",
                kind: "LinkedField",
                name: "fx_linkless_auth_web_init",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "start_url",
                    storageKey: null
                }],
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: [e, t, r],
                kind: "Fragment",
                metadata: null,
                name: "FXLinklessAuthInitQuery",
                selections: o,
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: [t, r, e],
                kind: "Operation",
                name: "FXLinklessAuthInitQuery",
                selections: o
            },
            params: {
                id: n("FXLinklessAuthInitQuery_facebookRelayOperation"),
                metadata: {},
                name: "FXLinklessAuthInitQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)
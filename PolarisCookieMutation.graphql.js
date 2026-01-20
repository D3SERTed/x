__d("PolarisCookieMutation.graphql", ["PolarisCookieMutation_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "consent_to_everything"
            },
            t = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "first_party_tracking_opt_in"
            },
            r = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "ig_did"
            },
            o = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "opted_in_categories"
            },
            a = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "opted_in_controls"
            },
            i = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "third_party_tracking_opt_in"
            },
            l = [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "consent_to_everything",
                    variableName: "consent_to_everything"
                }, {
                    kind: "Variable",
                    name: "first_party_tracking_opt_in",
                    variableName: "first_party_tracking_opt_in"
                }, {
                    kind: "Variable",
                    name: "ig_did",
                    variableName: "ig_did"
                }, {
                    kind: "Variable",
                    name: "opted_in_categories",
                    variableName: "opted_in_categories"
                }, {
                    kind: "Variable",
                    name: "opted_in_controls",
                    variableName: "opted_in_controls"
                }, {
                    kind: "Literal",
                    name: "should_save_granular_controls",
                    value: !0
                }, {
                    kind: "Variable",
                    name: "third_party_tracking_opt_in",
                    variableName: "third_party_tracking_opt_in"
                }],
                concreteType: "TConsentMutationResponsePayload",
                kind: "LinkedField",
                name: "ig_browser_terminal_consent_mutation",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "success",
                    storageKey: null
                }],
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: [e, t, r, o, a, i],
                kind: "Fragment",
                metadata: null,
                name: "PolarisCookieMutation",
                selections: l,
                type: "Mutation",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: [r, t, i, o, a, e],
                kind: "Operation",
                name: "PolarisCookieMutation",
                selections: l
            },
            params: {
                id: n("PolarisCookieMutation_instagramRelayOperation"),
                metadata: {},
                name: "PolarisCookieMutation",
                operationKind: "mutation",
                text: null
            }
        }
    })();
    a.exports = e
}), null)
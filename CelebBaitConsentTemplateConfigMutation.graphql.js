__d("CelebBaitConsentTemplateConfigMutation.graphql", ["CelebBaitConsentTemplateConfigMutation_facebookRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "outcome"
            }],
            t = [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "outcome",
                    variableName: "outcome"
                }],
                kind: "ScalarField",
                name: "celeb_bait_write_consent_outcome",
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "CelebBaitConsentTemplateConfigMutation",
                selections: t,
                type: "Mutation",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "CelebBaitConsentTemplateConfigMutation",
                selections: t
            },
            params: {
                id: n("CelebBaitConsentTemplateConfigMutation_facebookRelayOperation"),
                metadata: {},
                name: "CelebBaitConsentTemplateConfigMutation",
                operationKind: "mutation",
                text: null
            }
        }
    })();
    a.exports = e
}), null)
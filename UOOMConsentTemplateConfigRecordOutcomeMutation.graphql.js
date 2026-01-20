__d("UOOMConsentTemplateConfigRecordOutcomeMutation.graphql", ["UOOMConsentTemplateConfigRecordOutcomeMutation_facebookRelayOperation"], (function(t, n, r, o, a, i) {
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
                    fields: [{
                        kind: "Variable",
                        name: "outcome",
                        variableName: "outcome"
                    }],
                    kind: "ObjectValue",
                    name: "input"
                }],
                concreteType: "XFBCTGpcSignalReconciliationRecordOutcomeData",
                kind: "LinkedField",
                name: "gpc_signal_reconciliation_record_outcome",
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
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "UOOMConsentTemplateConfigRecordOutcomeMutation",
                selections: t,
                type: "Mutation",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "UOOMConsentTemplateConfigRecordOutcomeMutation",
                selections: t
            },
            params: {
                id: n("UOOMConsentTemplateConfigRecordOutcomeMutation_facebookRelayOperation"),
                metadata: {},
                name: "UOOMConsentTemplateConfigRecordOutcomeMutation",
                operationKind: "mutation",
                text: null
            }
        }
    })();
    a.exports = e
}), null)
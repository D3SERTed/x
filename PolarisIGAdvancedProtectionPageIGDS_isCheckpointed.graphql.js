__d("PolarisIGAdvancedProtectionPageIGDS_isCheckpointed.graphql", ["PolarisIGAdvancedProtectionPageIGDSRefetchQuery.graphql"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        argumentDefinitions: [{
            kind: "RootArgument",
            name: "interface"
        }],
        kind: "Fragment",
        metadata: {
            refetch: {
                connection: null,
                fragmentPathInResult: [],
                operation: n("PolarisIGAdvancedProtectionPageIGDSRefetchQuery.graphql")
            }
        },
        name: "PolarisIGAdvancedProtectionPageIGDS_isCheckpointed",
        selections: [{
            kind: "RequiredField",
            field: {
                alias: null,
                args: [{
                    kind: "Literal",
                    name: "is_cds",
                    value: !0
                }],
                concreteType: "FXCALSettings",
                kind: "LinkedField",
                name: "fxcal_settings",
                plural: !1,
                selections: [{
                    kind: "RequiredField",
                    field: {
                        alias: null,
                        args: [{
                            kind: "Variable",
                            name: "interface",
                            variableName: "interface"
                        }, {
                            kind: "Literal",
                            name: "selected_node_id",
                            value: "ADVANCED_PROTECTION"
                        }],
                        concreteType: null,
                        kind: "LinkedField",
                        name: "node",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "__typename",
                            storageKey: null
                        }, {
                            kind: "InlineFragment",
                            selections: [{
                                kind: "RequiredField",
                                field: {
                                    alias: null,
                                    args: null,
                                    concreteType: "XFBFXAdvancedProtection",
                                    kind: "LinkedField",
                                    name: "fx_advanced_protection_data",
                                    plural: !1,
                                    selections: [{
                                        kind: "RequiredField",
                                        field: {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "is_checkpointed",
                                            storageKey: null
                                        },
                                        action: "THROW"
                                    }],
                                    storageKey: null
                                },
                                action: "THROW"
                            }],
                            type: "XFBFXSettingsAdvancedProtection",
                            abstractKey: null
                        }],
                        storageKey: null
                    },
                    action: "THROW"
                }],
                storageKey: "fxcal_settings(is_cds:true)"
            },
            action: "THROW"
        }],
        type: "Query",
        abstractKey: null
    };
    a.exports = e
}), null)
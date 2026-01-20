__d("PolarisIGAdvancedProtectionPageIGDSRefetchQuery.graphql", ["PolarisIGAdvancedProtectionPageIGDSRefetchQuery_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "interface"
            }],
            t = [{
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisIGAdvancedProtectionPageIGDSRefetchQuery",
                selections: [{
                    args: null,
                    kind: "FragmentSpread",
                    name: "PolarisIGAdvancedProtectionPageIGDS_isCheckpointed"
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisIGAdvancedProtectionPageIGDSRefetchQuery",
                selections: [{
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
                                alias: null,
                                args: null,
                                concreteType: "XFBFXAdvancedProtection",
                                kind: "LinkedField",
                                name: "fx_advanced_protection_data",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_checkpointed",
                                    storageKey: null
                                }],
                                storageKey: null
                            }],
                            type: "XFBFXSettingsAdvancedProtection",
                            abstractKey: null
                        }, {
                            kind: "InlineFragment",
                            selections: t,
                            type: "XFBFXSettingsAdPreferences",
                            abstractKey: null
                        }, {
                            kind: "InlineFragment",
                            selections: t,
                            type: "XFBFXSettingsSecurityAndLogin",
                            abstractKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: "fxcal_settings(is_cds:true)"
                }]
            },
            params: {
                id: n("PolarisIGAdvancedProtectionPageIGDSRefetchQuery_instagramRelayOperation"),
                metadata: {},
                name: "PolarisIGAdvancedProtectionPageIGDSRefetchQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)
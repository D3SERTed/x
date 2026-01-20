__d("PolarisIGAdvancedProtectionPageUnifiedDataQuery.graphql", ["PolarisIGAdvancedProtectionPageUnifiedDataQuery_instagramRelayOperation", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "interface"
            }],
            t = [{
                kind: "Variable",
                name: "interface",
                variableName: "interface"
            }, {
                kind: "Literal",
                name: "selected_node_id",
                value: "ADVANCED_PROTECTION"
            }],
            r = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_show_xmds_flow",
                storageKey: null
            },
            o = [{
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
                name: "PolarisIGAdvancedProtectionPageUnifiedDataQuery",
                selections: [{
                    kind: "RequiredField",
                    field: {
                        alias: null,
                        args: null,
                        concreteType: "FXCALSettings",
                        kind: "LinkedField",
                        name: "fxcal_settings",
                        plural: !1,
                        selections: [{
                            kind: "RequiredField",
                            field: {
                                alias: null,
                                args: t,
                                concreteType: null,
                                kind: "LinkedField",
                                name: "node",
                                plural: !1,
                                selections: [{
                                    kind: "InlineFragment",
                                    selections: [{
                                        kind: "RequiredField",
                                        field: r,
                                        action: "THROW"
                                    }],
                                    type: "XFBFXSettingsAdvancedProtection",
                                    abstractKey: null
                                }],
                                storageKey: null
                            },
                            action: "THROW"
                        }],
                        storageKey: null
                    },
                    action: "THROW"
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisIGAdvancedProtectionPageUnifiedDataQuery",
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "FXCALSettings",
                    kind: "LinkedField",
                    name: "fxcal_settings",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: t,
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
                            selections: [r],
                            type: "XFBFXSettingsAdvancedProtection",
                            abstractKey: null
                        }, {
                            kind: "InlineFragment",
                            selections: o,
                            type: "XFBFXSettingsAdPreferences",
                            abstractKey: null
                        }, {
                            kind: "InlineFragment",
                            selections: o,
                            type: "XFBFXSettingsSecurityAndLogin",
                            abstractKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: n("PolarisIGAdvancedProtectionPageUnifiedDataQuery_instagramRelayOperation"),
                metadata: {},
                name: "PolarisIGAdvancedProtectionPageUnifiedDataQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)
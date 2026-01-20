__d("PolarisIGAdvancedProtectionPageIGDSQuery.graphql", ["PolarisIGAdvancedProtectionPageIGDSQuery_instagramRelayOperation", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "interface"
            }],
            t = [{
                kind: "Literal",
                name: "is_cds",
                value: !0
            }],
            r = [{
                kind: "Variable",
                name: "interface",
                variableName: "interface"
            }, {
                kind: "Literal",
                name: "selected_node_id",
                value: "ADVANCED_PROTECTION"
            }],
            o = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            },
            a = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "display_name",
                storageKey: null
            },
            i = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "type",
                storageKey: null
            },
            l = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "name",
                storageKey: null
            },
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_identifier",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "body_one",
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "body_two",
                storageKey: null
            },
            m = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "body_three",
                storageKey: null
            },
            p = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "__typename",
                storageKey: null
            },
            _ = [o];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisIGAdvancedProtectionPageIGDSQuery",
                selections: [{
                    kind: "RequiredField",
                    field: {
                        alias: null,
                        args: t,
                        concreteType: "FXCALSettings",
                        kind: "LinkedField",
                        name: "fxcal_settings",
                        plural: !1,
                        selections: [{
                            kind: "RequiredField",
                            field: {
                                alias: null,
                                args: r,
                                concreteType: null,
                                kind: "LinkedField",
                                name: "node",
                                plural: !1,
                                selections: [{
                                    kind: "RequiredField",
                                    field: {
                                        alias: null,
                                        args: null,
                                        concreteType: null,
                                        kind: "LinkedField",
                                        name: "viewer_identity",
                                        plural: !1,
                                        selections: [{
                                            kind: "RequiredField",
                                            field: o,
                                            action: "THROW"
                                        }, {
                                            kind: "RequiredField",
                                            field: a,
                                            action: "THROW"
                                        }, {
                                            kind: "RequiredField",
                                            field: {
                                                alias: null,
                                                args: null,
                                                concreteType: "XFBFXPlatformInfo",
                                                kind: "LinkedField",
                                                name: "platform_info",
                                                plural: !1,
                                                selections: [{
                                                    kind: "RequiredField",
                                                    field: i,
                                                    action: "THROW"
                                                }, {
                                                    kind: "RequiredField",
                                                    field: l,
                                                    action: "THROW"
                                                }],
                                                storageKey: null
                                            },
                                            action: "THROW"
                                        }, {
                                            kind: "RequiredField",
                                            field: {
                                                alias: null,
                                                args: null,
                                                concreteType: "XFBFXProfilePictureInfo",
                                                kind: "LinkedField",
                                                name: "profile_picture_info",
                                                plural: !1,
                                                selections: [{
                                                    kind: "RequiredField",
                                                    field: s,
                                                    action: "THROW"
                                                }],
                                                storageKey: null
                                            },
                                            action: "THROW"
                                        }, {
                                            kind: "RequiredField",
                                            field: u,
                                            action: "THROW"
                                        }],
                                        storageKey: null
                                    },
                                    action: "THROW"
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
                                                    concreteType: "XFBFXAdvancedProtectionContent",
                                                    kind: "LinkedField",
                                                    name: "content",
                                                    plural: !1,
                                                    selections: [{
                                                        kind: "RequiredField",
                                                        field: {
                                                            alias: null,
                                                            args: null,
                                                            concreteType: "XFBIGAdvancedProtectionContentCheckpointPreXMDS",
                                                            kind: "LinkedField",
                                                            name: "ig_checkpoint_pre_xmds",
                                                            plural: !1,
                                                            selections: [{
                                                                kind: "RequiredField",
                                                                field: c,
                                                                action: "THROW"
                                                            }, {
                                                                kind: "RequiredField",
                                                                field: d,
                                                                action: "THROW"
                                                            }, m],
                                                            storageKey: null
                                                        },
                                                        action: "THROW"
                                                    }],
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
                }, {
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
                name: "PolarisIGAdvancedProtectionPageIGDSQuery",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "FXCALSettings",
                    kind: "LinkedField",
                    name: "fxcal_settings",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: r,
                        concreteType: null,
                        kind: "LinkedField",
                        name: "node",
                        plural: !1,
                        selections: [p, {
                            alias: null,
                            args: null,
                            concreteType: null,
                            kind: "LinkedField",
                            name: "viewer_identity",
                            plural: !1,
                            selections: [p, o, a, {
                                alias: null,
                                args: null,
                                concreteType: "XFBFXPlatformInfo",
                                kind: "LinkedField",
                                name: "platform_info",
                                plural: !1,
                                selections: [i, l],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XFBFXProfilePictureInfo",
                                kind: "LinkedField",
                                name: "profile_picture_info",
                                plural: !1,
                                selections: [s],
                                storageKey: null
                            }, u],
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
                                    concreteType: "XFBFXAdvancedProtectionContent",
                                    kind: "LinkedField",
                                    name: "content",
                                    plural: !1,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        concreteType: "XFBIGAdvancedProtectionContentCheckpointPreXMDS",
                                        kind: "LinkedField",
                                        name: "ig_checkpoint_pre_xmds",
                                        plural: !1,
                                        selections: [c, d, m],
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, {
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
                            selections: _,
                            type: "XFBFXSettingsAdPreferences",
                            abstractKey: null
                        }, {
                            kind: "InlineFragment",
                            selections: _,
                            type: "XFBFXSettingsSecurityAndLogin",
                            abstractKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: "fxcal_settings(is_cds:true)"
                }]
            },
            params: {
                id: n("PolarisIGAdvancedProtectionPageIGDSQuery_instagramRelayOperation"),
                metadata: {},
                name: "PolarisIGAdvancedProtectionPageIGDSQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)
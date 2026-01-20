__d("PolarisLoggedOutDialogV2Content_query.graphql", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        argumentDefinitions: [{
            kind: "RootArgument",
            name: "id"
        }, {
            kind: "RootArgument",
            name: "location_id"
        }, {
            kind: "RootArgument",
            name: "shared_entity_id"
        }, {
            kind: "RootArgument",
            name: "shid"
        }, {
            kind: "RootArgument",
            name: "skip_location"
        }, {
            kind: "RootArgument",
            name: "skip_sharer"
        }, {
            kind: "RootArgument",
            name: "skip_user"
        }],
        kind: "Fragment",
        metadata: null,
        name: "PolarisLoggedOutDialogV2Content_query",
        selections: [{
            condition: "skip_user",
            kind: "Condition",
            passingValue: !1,
            selections: [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "id",
                    variableName: "id"
                }],
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "fetch__XDTUserDict",
                plural: !1,
                selections: [{
                    kind: "RequiredField",
                    field: {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "pk",
                        storageKey: null
                    },
                    action: "LOG"
                }, {
                    kind: "RequiredField",
                    field: {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "username",
                        storageKey: null
                    },
                    action: "LOG"
                }, {
                    kind: "RequiredField",
                    field: {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "profile_pic_url",
                        storageKey: null
                    },
                    action: "LOG"
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "profile_pic_url_hd",
                    storageKey: null
                }],
                storageKey: null
            }]
        }, {
            condition: "skip_location",
            kind: "Condition",
            passingValue: !1,
            selections: [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "location_id_str",
                    variableName: "location_id"
                }],
                concreteType: "XDTAsyncLocationWebInfoData",
                kind: "LinkedField",
                name: "xdt_location_get_web_info",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTNativeLocationData",
                    kind: "LinkedField",
                    name: "native_location_data",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTPageLocationDict",
                        kind: "LinkedField",
                        name: "location_info",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "name",
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            }]
        }, {
            condition: "skip_sharer",
            kind: "Condition",
            passingValue: !1,
            selections: [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "media_id",
                    variableName: "shared_entity_id"
                }, {
                    kind: "Variable",
                    name: "shid",
                    variableName: "shid"
                }],
                concreteType: "XDTShidUserResponse",
                kind: "LinkedField",
                name: "xdt_get_relationship_for_shid_logged_out",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTUserDict",
                    kind: "LinkedField",
                    name: "sender",
                    plural: !1,
                    selections: [{
                        args: null,
                        kind: "FragmentSpread",
                        name: "usePolarisSharerInformation_sender"
                    }],
                    storageKey: null
                }],
                storageKey: null
            }]
        }],
        type: "Query",
        abstractKey: null
    };
    a.exports = e
}), null)
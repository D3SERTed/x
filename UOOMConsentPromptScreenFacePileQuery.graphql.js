__d("UOOMConsentPromptScreenFacePileQuery.graphql", ["UOOMConsentPromptScreenFacePileQuery_facebookRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            },
            t = {
                alias: null,
                args: null,
                concreteType: "XFBFXPlatformInfo",
                kind: "LinkedField",
                name: "platform_info",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "type",
                    storageKey: null
                }],
                storageKey: null
            },
            r = {
                alias: null,
                args: null,
                concreteType: "XFBFXProfilePictureInfo",
                kind: "LinkedField",
                name: "profile_picture_info",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "url",
                    storageKey: null
                }],
                storageKey: null
            },
            o = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_active",
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: [],
                kind: "Fragment",
                metadata: null,
                name: "UOOMConsentPromptScreenFacePileQuery",
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "FXManageAccountsQueries",
                    kind: "LinkedField",
                    name: "fx_accounts_management",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: null,
                        kind: "LinkedField",
                        name: "accounts",
                        plural: !0,
                        selections: [e, t, r, o],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: [],
                kind: "Operation",
                name: "UOOMConsentPromptScreenFacePileQuery",
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "FXManageAccountsQueries",
                    kind: "LinkedField",
                    name: "fx_accounts_management",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: null,
                        kind: "LinkedField",
                        name: "accounts",
                        plural: !0,
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "__typename",
                            storageKey: null
                        }, e, t, r, o],
                        storageKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: n("UOOMConsentPromptScreenFacePileQuery_facebookRelayOperation"),
                metadata: {},
                name: "UOOMConsentPromptScreenFacePileQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)
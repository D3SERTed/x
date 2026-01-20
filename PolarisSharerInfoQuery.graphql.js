__d("PolarisSharerInfoQuery.graphql", ["PolarisSharerInfoQuery_instagramRelayOperation", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "mediaId"
            },
            t = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "shid"
            },
            r = [{
                kind: "Variable",
                name: "media_id",
                variableName: "mediaId"
            }, {
                kind: "Variable",
                name: "shid",
                variableName: "shid"
            }],
            o = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            a = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url_hd",
                storageKey: null
            },
            i = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "full_name",
                storageKey: null
            },
            l = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: [e, t],
                kind: "Fragment",
                metadata: null,
                name: "PolarisSharerInfoQuery",
                selections: [{
                    alias: null,
                    args: r,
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
                        selections: [o, a, i, l],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: [t, e],
                kind: "Operation",
                name: "PolarisSharerInfoQuery",
                selections: [{
                    alias: null,
                    args: r,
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
                        selections: [o, a, i, l, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "id",
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: n("PolarisSharerInfoQuery_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_get_relationship_for_shid_logged_out"]
                },
                name: "PolarisSharerInfoQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)
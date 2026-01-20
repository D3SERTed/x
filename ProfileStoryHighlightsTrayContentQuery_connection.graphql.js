__d("ProfileStoryHighlightsTrayContentQuery_connection.graphql", ["ProfileStoryHighlightsTrayContentQuery_connection_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "after"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "before"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "first"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "last"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "max_highlights_to_fetch_on_pagination"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "user_id"
            }],
            t = [{
                kind: "Variable",
                name: "after",
                variableName: "after"
            }, {
                kind: "Variable",
                name: "before",
                variableName: "before"
            }, {
                kind: "Variable",
                name: "first",
                variableName: "first"
            }, {
                kind: "Variable",
                name: "last",
                variableName: "last"
            }, {
                kind: "Variable",
                name: "max_highlights_to_fetch_on_pagination",
                variableName: "max_highlights_to_fetch_on_pagination"
            }, {
                kind: "Variable",
                name: "user_id",
                variableName: "user_id"
            }],
            r = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "ProfileStoryHighlightsTrayContentQuery_connection",
                selections: [{
                    args: null,
                    kind: "FragmentSpread",
                    name: "PolarisProfileStoryHighlightsTrayContentFragment"
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "ProfileStoryHighlightsTrayContentQuery_connection",
                selections: [{
                    alias: "highlights",
                    args: t,
                    concreteType: "XDTMaterialTrayConnection",
                    kind: "LinkedField",
                    name: "xdt_api__v1__user_id__paginated_highlights_tray_connection",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTMaterialTrayEdge",
                        kind: "LinkedField",
                        name: "edges",
                        plural: !0,
                        selections: [{
                            alias: null,
                            args: null,
                            concreteType: "XDTReelDict",
                            kind: "LinkedField",
                            name: "node",
                            plural: !1,
                            selections: [r, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "title",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTReelCoverMediaClientDict",
                                kind: "LinkedField",
                                name: "cover_media",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTReelCoverMediaImageVersionClientDict",
                                    kind: "LinkedField",
                                    name: "cropped_image_version",
                                    plural: !1,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "url",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "user",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "username",
                                    storageKey: null
                                }, r],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "__typename",
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "cursor",
                            storageKey: null
                        }],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTPageInfo",
                        kind: "LinkedField",
                        name: "page_info",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "end_cursor",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "has_next_page",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "has_previous_page",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "start_cursor",
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }, {
                    alias: "highlights",
                    args: t,
                    filters: ["max_highlights_to_fetch_on_pagination", "user_id"],
                    handle: "connection",
                    key: "PolarisProfileStoryHighlightsTrayContentQuery_highlights",
                    kind: "LinkedHandle",
                    name: "xdt_api__v1__user_id__paginated_highlights_tray_connection"
                }]
            },
            params: {
                id: n("ProfileStoryHighlightsTrayContentQuery_connection_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__user_id__paginated_highlights_tray_connection"]
                },
                name: "ProfileStoryHighlightsTrayContentQuery_connection",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)
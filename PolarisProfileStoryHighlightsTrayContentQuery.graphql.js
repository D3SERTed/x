__d("PolarisProfileStoryHighlightsTrayContentQuery.graphql", ["PolarisProfileStoryHighlightsTrayContentQuery_instagramRelayOperation", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "after"
            },
            t = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "before"
            },
            r = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "first"
            },
            o = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "last"
            },
            a = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "max_highlights_to_fetch_on_pagination"
            },
            i = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "user_id"
            },
            l = [{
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
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: [e, t, r, o, a, i],
                kind: "Fragment",
                metadata: null,
                name: "PolarisProfileStoryHighlightsTrayContentQuery",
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
                argumentDefinitions: [i, a, r, o, t, e],
                kind: "Operation",
                name: "PolarisProfileStoryHighlightsTrayContentQuery",
                selections: [{
                    alias: "highlights",
                    args: l,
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
                            selections: [s, {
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
                                }, s],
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
                    args: l,
                    filters: ["max_highlights_to_fetch_on_pagination", "user_id"],
                    handle: "connection",
                    key: "PolarisProfileStoryHighlightsTrayContentQuery_highlights",
                    kind: "LinkedHandle",
                    name: "xdt_api__v1__user_id__paginated_highlights_tray_connection"
                }]
            },
            params: {
                id: n("PolarisProfileStoryHighlightsTrayContentQuery_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__user_id__paginated_highlights_tray_connection"]
                },
                name: "PolarisProfileStoryHighlightsTrayContentQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)
__d("PolarisProfileStoryHighlightsTrayContentFragment.graphql", ["ProfileStoryHighlightsTrayContentQuery_connection.graphql"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = ["highlights"];
        return {
            argumentDefinitions: [{
                kind: "RootArgument",
                name: "after"
            }, {
                kind: "RootArgument",
                name: "before"
            }, {
                kind: "RootArgument",
                name: "first"
            }, {
                kind: "RootArgument",
                name: "last"
            }, {
                kind: "RootArgument",
                name: "max_highlights_to_fetch_on_pagination"
            }, {
                kind: "RootArgument",
                name: "user_id"
            }],
            kind: "Fragment",
            metadata: {
                connection: [{
                    count: null,
                    cursor: null,
                    direction: "bidirectional",
                    path: e
                }],
                refetch: {
                    connection: {
                        forward: {
                            count: "first",
                            cursor: "after"
                        },
                        backward: {
                            count: "last",
                            cursor: "before"
                        },
                        path: e
                    },
                    fragmentPathInResult: [],
                    operation: n("ProfileStoryHighlightsTrayContentQuery_connection.graphql")
                }
            },
            name: "PolarisProfileStoryHighlightsTrayContentFragment",
            selections: [{
                alias: "highlights",
                args: [{
                    kind: "Variable",
                    name: "max_highlights_to_fetch_on_pagination",
                    variableName: "max_highlights_to_fetch_on_pagination"
                }, {
                    kind: "Variable",
                    name: "user_id",
                    variableName: "user_id"
                }],
                concreteType: "XDTMaterialTrayConnection",
                kind: "LinkedField",
                name: "__PolarisProfileStoryHighlightsTrayContentQuery_highlights_connection",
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
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "id",
                            storageKey: null
                        }, {
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisProfileStoryHighlightsTrayItem_reel"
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
            }],
            type: "Query",
            abstractKey: null
        }
    })();
    a.exports = e
}), null)
__d("polarisFeedDedupeIdsResolver.graphql", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = {
                kind: "RequiredField",
                field: {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "id",
                    storageKey: null
                },
                action: "LOG"
            },
            t = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "view_state_item_type",
                storageKey: null
            },
            n = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "brs_severity",
                storageKey: null
            },
            r = [e];
        return {
            argumentDefinitions: [],
            kind: "Fragment",
            metadata: null,
            name: "polarisFeedDedupeIdsResolver",
            selections: [{
                alias: null,
                args: null,
                concreteType: "XDTFeedTimelineResponseEdge",
                kind: "LinkedField",
                name: "edges",
                plural: !0,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTFeedItem",
                    kind: "LinkedField",
                    name: "node",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTMediaDict",
                        kind: "LinkedField",
                        name: "media",
                        plural: !1,
                        selections: [e, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "user",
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
                            }],
                            storageKey: null
                        }, t, n],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTAdInsertionItemClientDict",
                        kind: "LinkedField",
                        name: "ad",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "ad_id",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "global_position",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaDict",
                            kind: "LinkedField",
                            name: "items",
                            plural: !0,
                            selections: [e, {
                                alias: null,
                                args: null,
                                concreteType: "XDTPushupClientGapRulesClientDict",
                                kind: "LinkedField",
                                name: "item_client_gap_rules",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "post_gap_to_previous_ad",
                                    storageKey: null
                                }],
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "tracking_token",
                            storageKey: null
                        }, t, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "brs_threshold",
                            storageKey: null
                        }],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTExploreStory",
                        kind: "LinkedField",
                        name: "explore_story",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaDict",
                            kind: "LinkedField",
                            name: "media",
                            plural: !1,
                            selections: [e, n],
                            storageKey: null
                        }, t],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTEndOfFeedDemarcator",
                        kind: "LinkedField",
                        name: "end_of_feed_demarcator",
                        plural: !1,
                        selections: r,
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTStoriesInFeedItem",
                        kind: "LinkedField",
                        name: "stories_netego",
                        plural: !1,
                        selections: r,
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTSuggestedUsers",
                        kind: "LinkedField",
                        name: "suggested_users",
                        plural: !1,
                        selections: [e, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "type",
                            storageKey: null
                        }],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTBloksNetegoFeedItem",
                        kind: "LinkedField",
                        name: "bloks_netego",
                        plural: !1,
                        selections: [{
                            kind: "RequiredField",
                            field: {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "payload",
                                storageKey: null
                            },
                            action: "LOG"
                        }, e],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTAbraIcebreakersInFeedUnit",
                        kind: "LinkedField",
                        name: "abra_icebreakers_in_feed_unit",
                        plural: !1,
                        selections: r,
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTAd4AdInWebFeedUnit",
                        kind: "LinkedField",
                        name: "ad4ad_in_webfeed",
                        plural: !1,
                        selections: r,
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            }, {
                kind: "ClientExtension",
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "unfollowed_users",
                    storageKey: null
                }]
            }],
            type: "XDTFeedTimelineResponseConnection",
            abstractKey: null
        }
    })();
    a.exports = e
}), null)
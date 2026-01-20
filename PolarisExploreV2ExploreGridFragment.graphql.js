__d("PolarisExploreV2ExploreGridFragment.graphql", ["PolarisExploreGridPaginationQuery.graphql"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = ["xdt_api__v1__explore__grid_connection"],
            t = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            },
            r = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
                storageKey: null
            },
            o = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "width",
                storageKey: null
            },
            a = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "height",
                storageKey: null
            },
            i = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_type",
                storageKey: null
            },
            l = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_height",
                storageKey: null
            },
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_width",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "pk",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                concreteType: "XDTSharingFrictionInfo",
                kind: "LinkedField",
                name: "sharing_friction_info",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "bloks_app_url",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "sharing_friction_payload",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "should_have_sharing_friction",
                    storageKey: null
                }],
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "taken_at",
                storageKey: null
            },
            m = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_verified",
                storageKey: null
            },
            p = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            _ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            },
            f = {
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
                    name: "full_name",
                    storageKey: null
                }, m, u, p, _],
                storageKey: null
            },
            g = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_dash_manifest",
                storageKey: null
            },
            h = {
                alias: null,
                args: null,
                concreteType: "XDTVideoVersion",
                kind: "LinkedField",
                name: "video_versions",
                plural: !0,
                selections: [o, a, r, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "type",
                    storageKey: null
                }],
                storageKey: null
            },
            y = {
                alias: null,
                args: null,
                concreteType: "XDTIconSpec",
                kind: "LinkedField",
                name: "icon",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "icon_glyph",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "icon_type",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "name",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "src",
                    storageKey: null
                }],
                storageKey: null
            },
            C = [{
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "dark",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "light",
                storageKey: null
            }],
            b = [{
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action_url",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "button_type",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_chevron",
                storageKey: null
            }, y, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_text_centered",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "secondary_text",
                storageKey: null
            }, {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "secondary_text_color",
                plural: !1,
                selections: C,
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text",
                storageKey: null
            }, {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "text_color",
                plural: !1,
                selections: C,
                storageKey: null
            }],
            v = {
                kind: "RequiredField",
                field: u,
                action: "THROW"
            },
            S = [{
                alias: null,
                args: null,
                concreteType: "XDTMediaDict",
                kind: "LinkedField",
                name: "media",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTMediaDict",
                    kind: "LinkedField",
                    name: "carousel_media",
                    plural: !0,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "carousel_parent_id",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "explore_pivot_grid",
                        storageKey: null
                    }, t, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "is_dash_eligible",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTImageVersion2",
                        kind: "LinkedField",
                        name: "image_versions2",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            concreteType: "XDTImageCandidate",
                            kind: "LinkedField",
                            name: "candidates",
                            plural: !0,
                            selections: [r, o, a],
                            storageKey: null
                        }],
                        storageKey: null
                    }, i, l, s, u, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "preview",
                        storageKey: null
                    }, c, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "shop_routing_user_id",
                        storageKey: null
                    }, d, {
                        alias: null,
                        args: null,
                        concreteType: "XDTUserTagInfosDict",
                        kind: "LinkedField",
                        name: "usertags",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            concreteType: "XDTUserTagInfoDict",
                            kind: "LinkedField",
                            name: "in",
                            plural: !0,
                            selections: [{
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "position",
                                storageKey: null
                            }, f],
                            storageKey: null
                        }],
                        storageKey: null
                    }, g, h],
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "carousel_media_count",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "carousel_media_ids",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "carousel_media_pending_post_count",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "code",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "comment_count",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "comments_disabled",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "fbid",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "filter_type",
                    storageKey: null
                }, {
                    kind: "RequiredField",
                    field: t,
                    action: "THROW"
                }, {
                    alias: null,
                    args: null,
                    concreteType: "XDTImageVersion2",
                    kind: "LinkedField",
                    name: "image_versions2",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTImageCandidate",
                        kind: "LinkedField",
                        name: "candidates",
                        plural: !0,
                        selections: [a, r, o],
                        storageKey: null
                    }],
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "like_and_view_counts_disabled",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "like_count",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "logging_info_token",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: "XDTMediaOverlayPayloadSchema",
                    kind: "LinkedField",
                    name: "media_overlay_info",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTButtonSpec",
                        kind: "LinkedField",
                        name: "banner",
                        plural: !1,
                        selections: b,
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTBloksRenderResponse",
                        kind: "LinkedField",
                        name: "bloks_data",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "layout",
                            storageKey: null
                        }],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTButtonSpec",
                        kind: "LinkedField",
                        name: "buttons",
                        plural: !0,
                        selections: b,
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "description",
                        storageKey: null
                    }, y, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "misinformation_type",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "overlay_applied_timestamp",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "overlay_layout",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "overlay_type",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "session_id",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "sub_category",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "title",
                        storageKey: null
                    }],
                    storageKey: null
                }, {
                    kind: "RequiredField",
                    field: i,
                    action: "THROW"
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "number_of_qualities",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "organic_tracking_token",
                    storageKey: null
                }, l, s, v, {
                    alias: null,
                    args: null,
                    concreteType: "XDTPrefetchInstructions",
                    kind: "LinkedField",
                    name: "prefetch_instructions",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "should_force_new_preload_chaining",
                        storageKey: null
                    }],
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "share_count_disabled",
                    storageKey: null
                }, c, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "should_request_ads",
                    storageKey: null
                }, d, {
                    alias: null,
                    args: null,
                    concreteType: "XDTUserDict",
                    kind: "LinkedField",
                    name: "user",
                    plural: !1,
                    selections: [t, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "is_embeds_disabled",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "is_favorite",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "is_private",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "is_unpublished",
                        storageKey: null
                    }, m, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "latest_reel_media",
                        storageKey: null
                    }, v, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "pk_id",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "profile_pic_id",
                        storageKey: null
                    }, p, _],
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: "XDTUserTagInfosDict",
                    kind: "LinkedField",
                    name: "usertags",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTUserTagInfoDict",
                        kind: "LinkedField",
                        name: "in",
                        plural: !0,
                        selections: [f],
                        storageKey: null
                    }],
                    storageKey: null
                }, g, h, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "view_count",
                    storageKey: null
                }],
                storageKey: null
            }];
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
                name: "is_nonpersonalized_explore"
            }, {
                kind: "RootArgument",
                name: "last"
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
                    operation: n("PolarisExploreGridPaginationQuery.graphql")
                }
            },
            name: "PolarisExploreV2ExploreGridFragment",
            selections: [{
                alias: "xdt_api__v1__explore__grid_connection",
                args: [{
                    kind: "Variable",
                    name: "is_nonpersonalized_explore",
                    variableName: "is_nonpersonalized_explore"
                }],
                concreteType: "XDTExploreGridConnectionResponse",
                kind: "LinkedField",
                name: "__PolarisExploreGrid__xdt_api__v1__explore__grid_connection_connection",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTExploreGridConnectionResponseEdge",
                    kind: "LinkedField",
                    name: "edges",
                    plural: !0,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "cursor",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTExploreSectionalItem",
                        kind: "LinkedField",
                        name: "node",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            concreteType: "XDTExploreSectionalItemInfo",
                            kind: "LinkedField",
                            name: "explore_item_info",
                            plural: !1,
                            selections: [{
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "aspect_ratio",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "autoplay",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "num_columns",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "total_num_columns",
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "feed_type",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "layout_type",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTExploreLayoutContent",
                            kind: "LinkedField",
                            name: "layout_content",
                            plural: !1,
                            selections: [{
                                alias: null,
                                args: null,
                                concreteType: "XDTExploreMediaItem",
                                kind: "LinkedField",
                                name: "medias",
                                plural: !0,
                                selections: S,
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTExploreFillItem",
                                kind: "LinkedField",
                                name: "fill_items",
                                plural: !0,
                                selections: S,
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTExploreOneByTwoItem",
                                kind: "LinkedField",
                                name: "one_by_two_item",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTExploreTopClipsItemDict",
                                    kind: "LinkedField",
                                    name: "clips",
                                    plural: !1,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTClipsItemDict",
                                        kind: "LinkedField",
                                        name: "items",
                                        plural: !0,
                                        selections: S,
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }],
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisExploreV2MediaRowSection_sectionalItem"
                        }, {
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisExploreV2PrimaryItemSection_sectionalItem"
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "__typename",
                            storageKey: null
                        }],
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
                        name: "start_cursor",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "has_previous_page",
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
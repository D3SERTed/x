__d("PolarisClipsHomeLoggedOutRootFragment_query.graphql", ["PolarisClipsHomeLoggedOutRootPaginationQuery.graphql"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = ["xdt_api__v1__clips__clips_on_logged_out_connection_v2"],
            t = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "width",
                storageKey: null
            },
            r = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "height",
                storageKey: null
            },
            o = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
                storageKey: null
            },
            a = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "pk",
                storageKey: null
            },
            i = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            },
            l = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action_url",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "button_type",
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_chevron",
                storageKey: null
            },
            m = {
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
            p = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_text_centered",
                storageKey: null
            },
            _ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text",
                storageKey: null
            },
            f = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "secondary_text",
                storageKey: null
            },
            g = [{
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
            h = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "text_color",
                plural: !1,
                selections: g,
                storageKey: null
            },
            y = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "secondary_text_color",
                plural: !1,
                selections: g,
                storageKey: null
            },
            C = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "__typename",
                storageKey: null
            };
        return {
            argumentDefinitions: [{
                kind: "RootArgument",
                name: "after"
            }, {
                kind: "RootArgument",
                name: "before"
            }, {
                kind: "RootArgument",
                name: "data"
            }, {
                kind: "RootArgument",
                name: "first"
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
                    operation: n("PolarisClipsHomeLoggedOutRootPaginationQuery.graphql")
                }
            },
            name: "PolarisClipsHomeLoggedOutRootFragment_query",
            selections: [{
                kind: "RequiredField",
                field: {
                    alias: "xdt_api__v1__clips__clips_on_logged_out_connection_v2",
                    args: [{
                        kind: "Variable",
                        name: "data",
                        variableName: "data"
                    }],
                    concreteType: "XDTClipsFeedResponseConnection",
                    kind: "LinkedField",
                    name: "__PolarisClipsHomeLoggedOutRootFragment__xdt_api__v1__clips__clips_on_logged_out_connection_v2_connection",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTClipsFeedResponseEdge",
                        kind: "LinkedField",
                        name: "edges",
                        plural: !0,
                        selections: [{
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisClipsViewerFragment_edges"
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTClipsItemDict",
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
                                selections: [{
                                    kind: "RequiredField",
                                    field: {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "id",
                                        storageKey: null
                                    },
                                    action: "THROW"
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
                                    name: "taken_at",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTVideoVersion",
                                    kind: "LinkedField",
                                    name: "video_versions",
                                    plural: !0,
                                    selections: [t, r, o, {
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
                                    kind: "ScalarField",
                                    name: "is_dash_eligible",
                                    storageKey: null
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
                                    name: "video_dash_manifest",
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
                                        selections: [o, r, t],
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "original_height",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "original_width",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "organic_tracking_token",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "user",
                                    plural: !1,
                                    selections: [a, i, l, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "is_private",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "is_embeds_disabled",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "is_unpublished",
                                        storageKey: null
                                    }],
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
                                    name: "like_and_view_counts_disabled",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "can_viewer_reshare",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "product_type",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "media_type",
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
                                        selections: [{
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTUserDict",
                                            kind: "LinkedField",
                                            name: "user",
                                            plural: !1,
                                            selections: [a, {
                                                alias: null,
                                                args: null,
                                                kind: "ScalarField",
                                                name: "full_name",
                                                storageKey: null
                                            }, i, l, {
                                                alias: null,
                                                args: null,
                                                kind: "ScalarField",
                                                name: "is_verified",
                                                storageKey: null
                                            }],
                                            storageKey: null
                                        }],
                                        storageKey: null
                                    }],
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
                                        name: "buttons",
                                        plural: !0,
                                        selections: [s, u, c, d, m, p, _, f, h, y],
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "description",
                                        storageKey: null
                                    }, m, {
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
                                        name: "title",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTButtonSpec",
                                        kind: "LinkedField",
                                        name: "banner",
                                        plural: !1,
                                        selections: [s, u, c, d, m, p, f, y, _, h],
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTBloksRenderResponse",
                                        kind: "LinkedField",
                                        name: "bloks_data",
                                        plural: !1,
                                        selections: [C],
                                        storageKey: null
                                    }, {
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
                                        name: "session_id",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "sub_category",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }],
                                storageKey: null
                            }, C],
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
                },
                action: "THROW"
            }],
            type: "Query",
            abstractKey: null
        }
    })();
    a.exports = e
}), null)
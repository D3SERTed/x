__d("PolarisStoriesV3TrayContainerQuery.graphql", ["PolarisStoriesV3TrayContainerQuery_instagramRelayOperation", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: {},
                kind: "LocalArgument",
                name: "data"
            }, {
                defaultValue: {
                    max_id: "",
                    max_number_to_display: 0,
                    module: "stories_tray",
                    paginate: !1
                },
                kind: "LocalArgument",
                name: "suggestedUsersData"
            }],
            t = [{
                kind: "Variable",
                name: "request_data",
                variableName: "data"
            }],
            r = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            },
            o = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "muted",
                storageKey: null
            },
            a = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_id",
                storageKey: null
            },
            i = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "pk",
                storageKey: null
            },
            l = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            },
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "live_broadcast_visibility",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "live_broadcast_id",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_unpublished",
                storageKey: null
            },
            m = {
                alias: null,
                args: null,
                concreteType: "XDTRelationshipInfoDict",
                kind: "LinkedField",
                name: "friendship_status",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "following",
                    storageKey: null
                }],
                storageKey: null
            },
            p = {
                alias: null,
                args: null,
                concreteType: "XDTProfilePicUrlInfo",
                kind: "LinkedField",
                name: "hd_profile_pic_url_info",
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
            _ = [i, l, s, u, c, d, r, m, p],
            f = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "broadcast_owner",
                plural: !1,
                selections: _,
                storageKey: null
            },
            g = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "broadcast_status",
                storageKey: null
            },
            h = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "dash_abr_playback_url",
                storageKey: null
            },
            y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "dash_playback_url",
                storageKey: null
            },
            C = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "internal_only",
                storageKey: null
            },
            b = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_viewer_comment_allowed",
                storageKey: null
            },
            v = {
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
            S = [{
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
            R = {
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
                    selections: [{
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
                    }, v, {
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
                        selections: S,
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
                        selections: S,
                        storageKey: null
                    }],
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "description",
                    storageKey: null
                }, v, {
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
                }],
                storageKey: null
            },
            L = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "organic_tracking_token",
                storageKey: null
            },
            E = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "published_time",
                storageKey: null
            },
            k = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "ranked_position",
                storageKey: null
            },
            I = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "seen_ranked_position",
                storageKey: null
            },
            T = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "viewer_count",
                storageKey: null
            },
            D = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "visibility",
                storageKey: null
            },
            x = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "reel_type",
                storageKey: null
            },
            $ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_besties_media",
                storageKey: null
            },
            P = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "latest_besties_reel_media",
                storageKey: null
            },
            N = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "latest_reel_media",
                storageKey: null
            },
            M = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "seen",
                storageKey: null
            },
            w = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "expiring_at",
                storageKey: null
            },
            A = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "user",
                plural: !1,
                selections: [i, l, s, u, c, d, r, p, {
                    alias: null,
                    args: [{
                        kind: "Literal",
                        name: "fetch_latest_reel_media",
                        value: !0
                    }],
                    kind: "ScalarField",
                    name: "latest_reel_media",
                    storageKey: "latest_reel_media(fetch_latest_reel_media:true)"
                }, {
                    alias: null,
                    args: [{
                        kind: "Literal",
                        name: "fetch_reel_media_seen_timestamp",
                        value: !0
                    }],
                    kind: "ScalarField",
                    name: "reel_media_seen_timestamp",
                    storageKey: "reel_media_seen_timestamp(fetch_reel_media_seen_timestamp:true)"
                }],
                storageKey: null
            },
            F = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "__typename",
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisStoriesV3TrayContainerQuery",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "XDTMaterialTray",
                    kind: "LinkedField",
                    name: "xdt_api__v1__feed__reels_tray",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTBroadcast",
                        kind: "LinkedField",
                        name: "broadcasts",
                        plural: !0,
                        selections: [r, o, a, {
                            kind: "RequiredField",
                            field: f,
                            action: "THROW"
                        }, g, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "cobroadcasters",
                            plural: !0,
                            selections: _,
                            storageKey: null
                        }, h, y, C, b, R, L, E, k, I, T, D],
                        storageKey: null
                    }, {
                        kind: "RequiredField",
                        field: {
                            alias: null,
                            args: null,
                            concreteType: "XDTReelDict",
                            kind: "LinkedField",
                            name: "tray",
                            plural: !0,
                            selections: [r, x, $, P, o, N, M, w, k, I, A],
                            storageKey: null
                        },
                        action: "THROW"
                    }, {
                        args: null,
                        kind: "FragmentSpread",
                        name: "PolarisStoriesV3Tray_tray"
                    }, {
                        args: null,
                        kind: "FragmentSpread",
                        name: "PolarisStoriesV3TrayContextProvider_tray"
                    }],
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: "XDTViewer",
                    kind: "LinkedField",
                    name: "xdt_viewer",
                    plural: !1,
                    selections: [{
                        args: null,
                        kind: "FragmentSpread",
                        name: "PolarisStoriesV3Tray_viewer"
                    }, {
                        args: null,
                        kind: "FragmentSpread",
                        name: "PolarisStoriesV3TrayContextProvider_viewer"
                    }],
                    storageKey: null
                }, {
                    args: null,
                    kind: "FragmentSpread",
                    name: "PolarisStoriesV3Tray_suggestedUsers"
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisStoriesV3TrayContainerQuery",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "XDTMaterialTray",
                    kind: "LinkedField",
                    name: "xdt_api__v1__feed__reels_tray",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTBroadcast",
                        kind: "LinkedField",
                        name: "broadcasts",
                        plural: !0,
                        selections: [r, o, a, f, g, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "cobroadcasters",
                            plural: !0,
                            selections: [i, l, s, u, c, d, r, m, p, F],
                            storageKey: null
                        }, h, y, C, b, R, L, E, k, I, T, D],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTReelDict",
                        kind: "LinkedField",
                        name: "tray",
                        plural: !0,
                        selections: [r, x, $, P, o, N, M, w, k, I, A, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "latest_wearables_reel_media_long",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "unseen_wearables_media_igids",
                            storageKey: null
                        }, F],
                        storageKey: null
                    }, {
                        kind: "ClientExtension",
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "refresh_key",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "refresh_latency",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "tray_session_id",
                            storageKey: null
                        }]
                    }],
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: "XDTViewer",
                    kind: "LinkedField",
                    name: "xdt_viewer",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTUserDict",
                        kind: "LinkedField",
                        name: "user",
                        plural: !1,
                        selections: [l, r, c],
                        storageKey: null
                    }],
                    storageKey: null
                }, {
                    alias: "ayml",
                    args: [{
                        kind: "Variable",
                        name: "data",
                        variableName: "suggestedUsersData"
                    }],
                    concreteType: "XDTStrictSuggestedUsersResponseV2",
                    kind: "LinkedField",
                    name: "xdt_api__v1__ayml__strict",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTSuggestedUsersGroupsV2",
                        kind: "LinkedField",
                        name: "groups",
                        plural: !0,
                        selections: [{
                            alias: null,
                            args: null,
                            concreteType: "XDTSuggestedUserItemV2",
                            kind: "LinkedField",
                            name: "items",
                            plural: !0,
                            selections: [{
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "user",
                                plural: !1,
                                selections: [r, l, c, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_private",
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "uuid",
                                storageKey: null
                            }],
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: n("PolarisStoriesV3TrayContainerQuery_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__feed__reels_tray", "xdt_viewer", "xdt_api__v1__ayml__strict"]
                },
                name: "PolarisStoriesV3TrayContainerQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)
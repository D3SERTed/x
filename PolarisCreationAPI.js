__d("PolarisCreationAPI", ["CxpIgClientXpostInteroperabilityPlatformFalcoEvent", "FBLogger", "PolarisInstajax", "PolarisInstapi", "PolarisProfessionalConversionUtils", "PolarisViewer", "getErrorSafe", "isStringNullOrEmpty", "polarisCrosspostingGating", "polarisVideoMergeUtils", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.abraCrossPostingConfig,
            n = e.archiveOnly,
            r = e.automaticThreadsCrosspostingEnabled,
            o = e.caption,
            a = e.collaborators,
            i = e.customAccessibilityCaption,
            l = e.disableComments,
            s = e.disableLikeViewCounts,
            u = e.disableOaReuse,
            c = e.enableVideoAds,
            d = e.geoTag,
            m = e.isMetaOnlyPost,
            p = e.shareToFacebookAutomaticCrosspostSetting,
            _ = e.shareToFacebookDestinationID,
            f = e.shareToFacebookDestinationType,
            g = e.shareToThreadsDestinationID,
            h = e.shouldShareToFacebook,
            y = e.shouldShareToThreads,
            C = e.type,
            b = e.upcomingEventId,
            v = e.uploadId,
            S = e.usertags,
            R = e.videoSubtitlesEnabled,
            L, E, k, I;
        d && (L = {
            geotag_enabled: String(!0),
            location: JSON.stringify({
                facebook_places_id: d.external_id,
                lat: d.lat,
                lng: d.lng
            })
        }), S.length > 0 && (E = JSON.stringify({
            in: S.map(function(e) {
                return babelHelpers.extends({}, e.position.length > 0 ? {
                    position: e.position
                } : {}, {
                    user_id: e.userId
                })
            })
        })), b != null && (k = JSON.stringify({
            id: b
        })), a != null && (a == null ? void 0 : a.length) > 0 && (I = JSON.stringify(a == null ? void 0 : a.map(function(e) {
            return e.userId
        })));
        var T, D, x, $, P, N;
        y === !0 && g != null && (x = !0, $ = g, r === !1 && (P = JSON.stringify(["AUTO_CROSSPOST_SETTING"]))), h === !0 && p === !1 && (D = JSON.stringify(["AUTO_CROSSPOST_SETTING"])), f === "FB_PAGE" ? N = "PAGE" : N = "USER", C === "video" && h === !0 && (T = "2");
        var M = null,
            w = null,
            A = null;
        if ((t == null ? void 0 : t.audioClusterId) != null) {
            var F, O, B, W;
            M = {
                audio_asset_id: ((F = t.audioAssetId) != null ? F : 0).toString(),
                audio_asset_start_time_in_ms: t.audioAssetStartTimeMs,
                audio_cluster_id: ((O = t.audioClusterId) != null ? O : 0).toString(),
                browse_session_id: t.browseSessionId,
                derived_content_start_time_in_ms: t.derivedContentStartTimeMs,
                overlap_duration_in_ms: t.overlapDurationMs,
                product: t.product
            }, w = {
                song: {
                    audio_apply_source: t.audioApplySource,
                    audio_asset_id: ((B = t.audioAssetId) != null ? B : 0).toString(),
                    audio_cluster_id: ((W = t.audioClusterId) != null ? W : 0).toString(),
                    is_picked_precapture: t.isPickedPrecapture,
                    is_saved: t.isSaved,
                    volume_level: t.volumeLevel
                }
            }
        }(t == null ? void 0 : t.mediaId) != null && (A = {
            media_id: t.mediaId
        });
        var q = "library";
        ((t == null ? void 0 : t.mediaType) === "video" || (t == null ? void 0 : t.mediaType) === "image") && (q = "c50_to_ig_direct_share");
        var U = babelHelpers.extends({
            archive_only: n,
            caption: o,
            clips_share_preview_to_feed: "1",
            cross_app_share_fb_validation_check_bypass: D,
            cross_app_share_type: T,
            custom_accessibility_caption: i,
            disable_comments: l === !0 ? "1" : "0",
            disable_oa_reuse: u,
            igtv_ads_toggled_on: c === !0 ? "1" : void 0,
            igtv_share_preview_to_feed: 1,
            invite_coauthor_user_ids_string: I,
            is_meta_only_post: m === !0 ? "1" : "0",
            is_unified_video: 1,
            like_and_view_counts_disabled: s === !0 ? "1" : "0",
            media_share_flow: "creation_flow",
            share_to_facebook: h === !0 ? "true" : "",
            share_to_fb_destination_id: _,
            share_to_fb_destination_type: N,
            share_to_threads: x,
            share_to_threads_destination_id: $,
            share_to_threads_validation_bypass: P,
            source_type: q,
            upcoming_event: k,
            upload_id: v,
            usertags: E,
            video_subtitles_enabled: R === !0 ? "1" : "0"
        }, L);
        return M != null && w != null && (U.music_params = JSON.stringify(M), U.clips_audio_metadata = JSON.stringify(w)), A != null && (U.stella_data = JSON.stringify(A)), U
    }

    function s(t) {
        var n = t.type === "video";
        if (d(n ? "REELS" : "FEED", t.uploadId, t.shouldShareToFacebook === !0, t.shareToFacebookAutomaticCrosspostSetting === !0, t.shareToFacebookDestinationID), n) {
            var r = e(t);
            return o("PolarisInstapi").apiPost(o("polarisVideoMergeUtils").CONFIGURE_TO_CLIPS_ENDPOINT, {
                body: r
            }, {
                options: {
                    timeout: o("PolarisInstajax").GENERIC_TIMEOUT_60
                }
            }).then(function(e) {
                return babelHelpers.extends({}, e.data, {
                    status: e.status,
                    statusCode: e.statusCode
                })
            })
        } else {
            var a = e(t);
            return o("PolarisInstapi").apiPost("/api/v1/media/configure/", {
                body: a
            }, {
                options: {
                    timeout: o("PolarisInstajax").GENERIC_TIMEOUT_60
                }
            }).then(function(e) {
                return babelHelpers.extends({}, e.data, {
                    status: e.status,
                    statusCode: e.statusCode
                })
            })
        }
    }

    function u(e) {
        var t = e.lat,
            n = e.lng,
            a = e.searchQuery,
            i = e.rankToken,
            l = i === void 0 ? r("uuidv4")() : i,
            s = e.before,
            u = {
                latitude: t,
                longitude: n,
                rankToken: l,
                timestamp: String(Math.floor(Date.now() / 1e3))
            };
        return r("isStringNullOrEmpty")(a) || (u.search_query = a), o("PolarisInstapi").apiGet("/api/v1/location_search/", {
            query: u
        }, {
            before: s
        }).then(function(e) {
            return e.data
        })
    }

    function c(e) {
        var t = e.archiveOnly,
            n = e.automaticThreadsCrosspostingEnabled,
            a = e.caption,
            i = e.clientSidecarId,
            l = e.collaborators,
            s = e.customAccessibilityCaptionMap,
            u = e.disableComments,
            c = e.disableLikeViewCounts,
            m = e.geoTag,
            p = e.isMetaOnlyPost,
            _ = e.isOpenToPublicSubmission,
            f = e.shareToFacebookAutomaticCrosspostSetting,
            g = e.shareToFacebookDestinationID,
            h = e.shareToFacebookDestinationType,
            y = e.shareToThreadsDestinationID,
            C = e.shouldShareToFacebook,
            b = e.shouldShareToThreads,
            v = e.uploadIds,
            S = e.usertagMap,
            R, L = m != null ? {
                geotag_enabled: String(!0),
                location: {
                    facebook_places_id: String(m.external_id),
                    lat: m.lat,
                    lng: m.lng
                }
            } : null,
            E = v.map(function(e) {
                var t, n, o = S.get(e);
                o != null && o.length > 0 && (t = JSON.stringify({
                    in: o.map(function(e) {
                        return {
                            position: e.position.length === 0 ? void 0 : e.position,
                            user_id: e.userId
                        }
                    })
                }));
                var a = s == null ? void 0 : s.get(e);
                return r("isStringNullOrEmpty")(a) || (n = a), {
                    custom_accessibility_caption: n,
                    upload_id: e,
                    usertags: t
                }
            });
        l != null && (l == null ? void 0 : l.length) > 0 && (R = JSON.stringify(l == null ? void 0 : l.map(function(e) {
            return e.userId
        })));
        var k = i != null ? i : Date.now().toString(),
            I, T, D, x;
        b === !0 && y != null && (I = !0, T = y, n === !1 && (D = JSON.stringify(["AUTO_CROSSPOST_SETTING"]))), h === "FB_PAGE" ? x = "PAGE" : x = "USER";
        var $ = babelHelpers.extends({
            archive_only: t,
            caption: a,
            children_metadata: E,
            client_sidecar_id: k,
            disable_comments: u === !0 ? "1" : "0",
            invite_coauthor_user_ids_string: R,
            is_meta_only_post: p === !0,
            is_open_to_public_submission: _ === !0,
            like_and_view_counts_disabled: c === !0 ? 1 : 0,
            media_share_flow: "creation_flow",
            share_to_facebook: C === !0 ? "true" : "",
            share_to_fb_destination_id: g,
            share_to_fb_destination_type: x,
            share_to_threads: I,
            share_to_threads_destination_id: T,
            share_to_threads_validation_bypass: D,
            source_type: "library"
        }, L);
        return d("FEED", v !== null ? v.toString() : "", C === !0, f === !0, g), o("PolarisInstapi").apiPost("/api/v1/media/configure_sidecar/", {
            body: $
        }, {
            options: {
                dataType: "json",
                timeout: o("PolarisInstajax").GENERIC_TIMEOUT_60
            }
        }).then(function(e) {
            return babelHelpers.extends({}, e.data, {
                status: e.status,
                statusCode: e.statusCode
            })
        })
    }

    function d(e, t, n, a, i) {
        try {
            var l = u();
            r("CxpIgClientXpostInteroperabilityPlatformFalcoEvent").log(function() {
                var r;
                return {
                    auto_xposting_settings: (r = {}, r[e] = a === !0 ? "true" : "false", r),
                    debug_info: {
                        "IG Web to FB": {
                            "Feed and Reels": o("polarisCrosspostingGating").polarisIGFBFeedAndReelsCrosspostingEnabled() ? "test" : "control",
                            "has FB destination": i != null ? "true" : "false"
                        }
                    },
                    entry_point: "ig_feed_composer",
                    event: "primary_click",
                    session_id: t,
                    session_xposting_enabled: n,
                    source_account_type: l,
                    surface_name: e
                }
            })
        } catch (e) {
            var s = r("getErrorSafe")(e);
            r("FBLogger")("ig_web").mustfix("cp logger exception " + s.message + " " + s.stack)
        }

        function u() {
            var e;
            if (r("PolarisViewer").data === null) e = o("PolarisProfessionalConversionUtils").InterestAccount.unknown;
            else {
                var t;
                if (((t = r("PolarisViewer").data) == null ? void 0 : t.is_professional_account) === !0) {
                    var n;
                    ((n = r("PolarisViewer").data) == null ? void 0 : n.is_business_account) === !0 ? e = o("PolarisProfessionalConversionUtils").InterestAccount.business : e = o("PolarisProfessionalConversionUtils").InterestAccount.media_creator
                } else e = o("PolarisProfessionalConversionUtils").InterestAccount.personal
            }
            return e
        }
    }
    l.configure = s, l.locationSearch = u, l.configureSidecar = c
}), 98)
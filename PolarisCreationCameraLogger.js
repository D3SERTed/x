__d("PolarisCreationCameraLogger", ["IgCameraEndCameraSessionFalcoEvent", "IgCameraEndGallerySessionFalcoEvent", "IgCameraEndPostCaptureSessionFalcoEvent", "IgCameraGallerySelectMediaFalcoEvent", "IgCameraShareMediaFalcoEvent", "IgCameraStartCameraSessionFalcoEvent", "IgCameraStartGallerySessionFalcoEvent", "IgCameraStartPostCaptureSessionFalcoEvent", "IgFeedGallerySelectMultipleFalcoEvent", "PolarisUA"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = o("PolarisUA").isDesktop() ? "creationModal" : "CreationStylePage",
        s = {
            ABRA_EXTERNAL_SHARE_TO_IG: 716,
            FEED_GALLERY_MAIN_BUTTON: 58,
            STORIES_MAIN_CAMERA_BUTTON: 2
        },
        u = {
            ACTION: 2,
            STATE_EVENT: 1
        },
        c = {
            CREATE: 2
        },
        d = {
            FEED: 6,
            STORY: 2
        },
        m = {
            CAPTURE: 1,
            FEED_RESHARE: 3,
            GALLERY: 2,
            MENTION_RESHARE: 4,
            OTHER: -1,
            PLATFORM: 5,
            PRODUCT_RESHARE: 8
        },
        p = {
            PHOTO: 1,
            VIDEO: 2
        },
        _ = {
            FEED: 7,
            STORY: 1
        };

    function f(t) {
        var n = t.entryPoint,
            o = t.sessionId;
        r("IgCameraStartCameraSessionFalcoEvent").log(function() {
            return {
                ar_core_version: null,
                camera_destination: d.FEED,
                camera_session_id: o,
                entry_point: n != null ? n : s.FEED_GALLERY_MAIN_BUTTON,
                event_type: u.STATE_EVENT,
                module: e,
                surface: c.CREATE
            }
        })
    }

    function g(t) {
        var n = t.entryPoint,
            o = t.sessionId;
        r("IgCameraEndCameraSessionFalcoEvent").log(function() {
            return {
                camera_destination: d.FEED,
                camera_position: 3,
                camera_session_id: o,
                capture_format_index: "",
                discovery_session_id: "",
                entry_point: n != null ? n : s.FEED_GALLERY_MAIN_BUTTON,
                event_type: u.STATE_EVENT,
                exit_point: 15,
                module: e,
                search_session_id: "",
                surface: c.CREATE
            }
        })
    }

    function h(t) {
        var n = t.entryPoint,
            o = t.sessionId;
        r("IgFeedGallerySelectMultipleFalcoEvent").log(function() {
            return {
                camera_session_id: o,
                entry_point: n != null ? n : s.FEED_GALLERY_MAIN_BUTTON,
                event_type: u.STATE_EVENT,
                gallery_type: "",
                module: e,
                select_multiple_enabled: !0,
                surface: c.CREATE
            }
        })
    }

    function y(t) {
        var n = t.entryPoint,
            o = t.mediaType,
            a = t.sessionId;
        r("IgCameraGallerySelectMediaFalcoEvent").log(function() {
            return {
                album_name: "",
                camera_destination: d.FEED,
                camera_session_id: a,
                camera_tools: [],
                camera_tools_struct: [],
                entry_point: n != null ? n : s.FEED_GALLERY_MAIN_BUTTON,
                event_type: u.STATE_EVENT,
                media_height: "",
                media_type: o,
                media_width: "",
                module: e,
                surface: c.CREATE
            }
        })
    }

    function C(t) {
        var n = t.entryPoint,
            o = t.sessionId;
        r("IgCameraStartGallerySessionFalcoEvent").log(function() {
            return {
                camera_destination: d.FEED,
                camera_session_id: o,
                camera_tools: [],
                entry_point: n != null ? n : s.FEED_GALLERY_MAIN_BUTTON,
                event_type: u.STATE_EVENT,
                module: e,
                surface: c.CREATE
            }
        })
    }

    function b(t) {
        var n = t.entryPoint,
            o = t.sessionId;
        r("IgCameraEndGallerySessionFalcoEvent").log(function() {
            return {
                camera_destination: d.FEED,
                camera_session_id: o,
                entry_point: n != null ? n : s.FEED_GALLERY_MAIN_BUTTON,
                event_type: u.STATE_EVENT,
                module: e,
                surface: c.CREATE
            }
        })
    }

    function v(t) {
        var n = t.entryPoint,
            o = t.mediaType,
            a = t.sessionId;
        r("IgCameraShareMediaFalcoEvent").log(function() {
            return {
                camera_destination: d.FEED,
                camera_position: 3,
                camera_session_id: a,
                camera_tools: [],
                camera_tools_struct: [],
                capture_type: 0,
                entry_point: n != null ? n : s.FEED_GALLERY_MAIN_BUTTON,
                event_type: u.STATE_EVENT,
                media_source: m.GALLERY,
                media_type: o,
                module: e,
                share_destination: _.FEED,
                surface: c.CREATE
            }
        })
    }

    function S(t) {
        var n = t.sessionId;
        r("IgCameraStartCameraSessionFalcoEvent").log(function() {
            return {
                ar_core_version: null,
                camera_destination: d.STORY,
                camera_session_id: n,
                entry_point: s.STORIES_MAIN_CAMERA_BUTTON,
                event_type: u.STATE_EVENT,
                module: e,
                surface: c.CREATE
            }
        })
    }

    function R(t) {
        var n = t.sessionId;
        r("IgCameraEndCameraSessionFalcoEvent").log(function() {
            return {
                camera_destination: d.STORY,
                camera_position: 3,
                camera_session_id: n,
                capture_format_index: "",
                discovery_session_id: "",
                entry_point: s.STORIES_MAIN_CAMERA_BUTTON,
                event_type: u.STATE_EVENT,
                exit_point: 15,
                module: e,
                search_session_id: "",
                surface: c.CREATE
            }
        })
    }

    function L(t) {
        var n = t.mediaType,
            o = t.sessionId;
        r("IgCameraGallerySelectMediaFalcoEvent").log(function() {
            return {
                album_name: "",
                camera_destination: d.STORY,
                camera_session_id: o,
                camera_tools: [],
                camera_tools_struct: [],
                entry_point: s.STORIES_MAIN_CAMERA_BUTTON,
                event_type: u.STATE_EVENT,
                media_height: "",
                media_type: n,
                media_width: "",
                module: e,
                surface: c.CREATE
            }
        })
    }

    function E(t) {
        var n = t.sessionId;
        r("IgCameraEndGallerySessionFalcoEvent").log(function() {
            return {
                camera_destination: d.STORY,
                camera_session_id: n,
                entry_point: s.STORIES_MAIN_CAMERA_BUTTON,
                event_type: u.STATE_EVENT,
                module: e,
                surface: c.CREATE
            }
        })
    }

    function k(t) {
        var n = t.mediaType,
            o = t.sessionId;
        r("IgCameraShareMediaFalcoEvent").log(function() {
            return {
                camera_destination: d.STORY,
                camera_position: 3,
                camera_session_id: o,
                camera_tools: [],
                camera_tools_struct: [],
                capture_type: 0,
                entry_point: s.STORIES_MAIN_CAMERA_BUTTON,
                event_type: u.STATE_EVENT,
                media_source: m.GALLERY,
                media_type: n,
                module: e,
                share_destination: _.STORY,
                surface: c.CREATE
            }
        })
    }

    function I(t) {
        var n = t.sessionId;
        r("IgCameraStartPostCaptureSessionFalcoEvent").log(function() {
            return {
                camera_destination: d.STORY,
                camera_position: 3,
                camera_session_id: n,
                camera_tools_struct: [],
                capture_format_index: "",
                capture_type: 0,
                composition_str_id: "",
                effect_indices: null,
                entry_point: s.STORIES_MAIN_CAMERA_BUTTON,
                event_type: u.STATE_EVENT,
                media_type: 0,
                module: e,
                surface: c.CREATE
            }
        })
    }

    function T(t) {
        var n = t.sessionId;
        r("IgCameraEndPostCaptureSessionFalcoEvent").log(function() {
            return {
                camera_destination: d.STORY,
                camera_position: 3,
                camera_session_id: n,
                camera_tools_struct: [],
                capture_format_index: "",
                composition_media_type: 0,
                composition_str_id: "",
                entry_point: s.STORIES_MAIN_CAMERA_BUTTON,
                event_type: u.STATE_EVENT,
                media_type: 0,
                module: e,
                surface: c.CREATE
            }
        })
    }
    l.InstagramCameraEntryPointTypes = s, l.InstagramCameraMediaTypes = p, l.logFeedCreationStartCameraSession = f, l.logFeedCreationEndCameraSession = g, l.logFeedCreationFeedGallerySelectMultiple = h, l.logFeedCreationFeedGallerySelectMedia = y, l.logFeedCreationCameraStartGallerySession = C, l.logFeedCreationCameraEndGallerySession = b, l.logFeedCreationShareMedia = v, l.logStoryCreationStartCameraSession = S, l.logStoryCreationEndCameraSession = R, l.logStoryCreationFeedGallerySelectMedia = L, l.logStoryCreationCameraEndGallerySession = E, l.logStoryCreationShareMedia = k, l.logStoryCreationStartPostCapture = I, l.logStoryCreationEndPostCapture = T
}), 98)
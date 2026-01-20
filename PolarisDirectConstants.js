__d("PolarisDirectConstants", ["IGDSThemeConstantsHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            ACTION_LOG: "action_log",
            ANIMATED_MEDIA: "animated_media",
            AR_EFFECT: "ar_effect",
            CLIP: "clip",
            CLIP_SHARE: "clip_share",
            CTA_LINK: "cta_link",
            DELETION: "deletion",
            DEPRECATED_CHANNEL: "deprecated_channel",
            FELIX_SHARE: "felix_share",
            GENERIC_XMA: "generic_xma",
            GUIDE_SHARE: "guide_share",
            HASHTAG: "hashtag",
            HISTORY_EDIT: "history_edit",
            LIKE: "like",
            LINK: "link",
            LIVE_INVITE_GUEST: "live_invite_guest",
            LIVE_VIDEO_SHARE: "live_video_share",
            LIVE_VIEWER_INVITE: "live_viewer_invite",
            LOCATION: "location",
            MEDIA: "media",
            MEDIA_SHARE: "media_share",
            PLACEHOLDER: "placeholder",
            POLL_VOTE: "poll_vote",
            PRODUCT: "product",
            PRODUCT_SHARE: "product_share",
            PROFILE: "profile",
            RAVEN_MEDIA: "raven_media",
            REACTION_LOG: "reaction_log",
            REEL_REACT: "reel_react",
            REEL_SHARE: "reel_share",
            SELFIE_STICKER: "selfie_sticker",
            STATIC_STICKER: "static_sticker",
            STORY_SHARE: "story_share",
            TEST: "test",
            TEXT: "text",
            TITLE: "title",
            TYPE_MAX: "type_max",
            USER_REACTION: "user_reaction",
            VIDEO_CALL_EVENT: "video_call_event",
            VOICE_MEDIA: "voice_media"
        },
        s = {
            OFF: 0,
            TEXT: 1,
            VISUAL: 2
        },
        u = {
            CREATED: "created",
            DELETED: "deleted"
        },
        c = {
            PERMANENT: "permanent",
            REPLAYABLE: "replayable"
        },
        d = "wss://edge-chat.instagram.com/chat",
        m = {
            DIRECT_INBOX: "direct_inbox",
            DIRECT_INBOX_SEARCH: "direct_inbox_search",
            DIRECT_THREAD: "direct_thread",
            DIRECT_THREAD_TOGGLE: "direct_thread_toggle",
            REEL_DIRECT: "reel_direct",
            REEL_DIRECT_INBOX: "reel_direct_inbox",
            REEL_DIRECT_SHARE_SHEET: "reel_direct_share_sheet",
            REEL_DIRECT_STORY_RESHARE: "reel_direct_story_reshare",
            REEL_DIRECT_THREAD: "reel_direct_thread",
            REEL_DIRECT_THREAD_DETAILS: "reel_direct_thread_details"
        },
        p = 31,
        _ = {
            GENERAL: 1,
            PRIMARY: 0
        },
        f = "\u2764\uFE0F",
        g = {
            CLICK: "click",
            LONG_PRESS: "long_press",
            SWIPE: "swipe"
        },
        h = "has_interop_upgraded",
        y = {
            BLOCK: "block",
            RESTRICT: "restrict"
        },
        C = {
            FALLBACK: "FALLBACK",
            WARNING_SCREENS: "WARNING_SCREENS"
        },
        b = {
            FALLBACK: "FALLBACK",
            FALSE_INFORMATION: "FALSE_INFORMATION"
        },
        v = 72,
        S = 157,
        R = 236,
        L = o("IGDSThemeConstantsHelpers").getNumericValue("direct-message-max-width"),
        E = 340;
    l.ThreadItemType = e, l.TypingStatus = s, l.LikeAction = u, l.RavenMediaViewMode = c, l.PROD_MQTT_GATEWAY = d, l.DirectScrollPerformanceContainerModules = m, l.MAX_DIRECT_THREAD_RECIPIENTS = p, l.Folders = _, l.DEFAULT_EMOJI_REACTION = f, l.DirectLoggingAction = g, l.HAS_INTEROP_UPGRADED = h, l.DirectGroupDialog = y, l.InformTreatmentTypeValues = C, l.InformTreatmentTitleValues = b, l.DIRECT_THREAD_SPINNER_HEIGHT_PX = v, l.DIRECT_ATTACHMENT_IMAGE_GRID_HEIGHT_PX = S, l.DIRECT_ATTACHMENT_IMAGE_GRID_WIDTH_PX = R, l.DIRECT_MESSAGE_MAX_WIDTH_PX = L, l.DIRECT_MEDIA_MAX_HEIGHT_PX = E
}), 98)
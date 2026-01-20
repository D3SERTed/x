__d("PolarisLiveConstants", ["$InternalEnum", "keyMirror"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 3e3,
        s = 3e3,
        u = 200,
        c = 500,
        d = 9 / 16,
        m = 720,
        p = {
            OWN: "OWN",
            SYSTEM: "SYSTEM",
            USER: "USER"
        },
        _ = {
            ACTIVE: "active",
            HARD_STOP: "hard_stop",
            INTERRUPTED: "interrupted",
            STOPPED: "stopped"
        },
        f = r("keyMirror")({
            close_friends: null,
            followers_you_follow_back: null,
            internal: null,
            practice: null,
            public: null,
            public_chat: null,
            subscribers: null
        }),
        g = n("$InternalEnum").Mirrored(["CONSUMPTION", "CREATION"]);
    l.HEARTBEAT_INTERVAL_MS = e, l.COMMENTS_INTERVAL_MS = s, l.COMMENT_MAX_STRING_LENGTH = u, l.MAX_COMMENTS_TO_PERSIST = c, l.VIDEO_ASPECT_RATIO = d, l.VIDEO_MAX_HEIGHT = m, l.LIVE_COMMENT_TYPES = p, l.LiveStatus = _, l.LiveAudience = f, l.LiveUseCase = g
}), 98)
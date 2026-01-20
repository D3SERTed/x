__d("PolarisLandingFormUtils", ["fbt", "PolarisAuthStrings", "getRGBString_NOT_SSR_SAFE_DO_NOT_USE", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = r("react")),
        c = {
            instagramGradient: {
                "@supports (background-clip: text)_WebkitTextFillColor": "xr1dnjh",
                "@supports (background-clip: text)_backgroundClip": "xfkzwfx",
                "@supports (background-clip: text)_backgroundImage": "xdseqzo",
                $$css: !0
            }
        },
        d = s._( /*BTDS*/ "with the people who get you"),
        m = s._( /*BTDS*/ "everyday moments"),
        p = s._( /*BTDS*/ "Share {everyday moments} with your close friends.", [s._param("everyday moments", u.jsx("span", {
            className: "xr1dnjh xfkzwfx xdseqzo",
            children: m
        }))]),
        _ = s._( /*BTDS*/ "Watch and send short, entertaining videos."),
        f = s._( /*BTDS*/ "See what's new with friends and favorite creators."),
        g = s._( /*BTDS*/ "Find what you're into and share it with your friends."),
        h = s._( /*BTDS*/ "Ask or reply to questions from your community."),
        y = s._( /*BTDS*/ "Match music to your favorite moments."),
        C = s._( /*BTDS*/ "Save your core memories in Story Highlights."),
        b = s._( /*BTDS*/ "Share videos and photos with just your Close Friends."),
        v = s._( /*BTDS*/ "Spark conversations with friends in the DMs"),
        S = s._( /*BTDS*/ "Drop a quick note for your friends to see.");

    function R(e, t, n) {
        switch (n) {
            case 0:
                return s._( /*BTDS*/ "Share what you\u2019re into {with the people who get you}.", [s._param("with the people who get you", u.jsx("span", {
                    className: "xr1dnjh xfkzwfx xdseqzo",
                    children: d
                }))]);
            case 2:
                return p;
            default:
                return s._( /*BTDS*/ "Sign up to see {photos} and {videos} from your friends.", [s._param("photos", u.jsx("span", {
                    style: {
                        color: e
                    },
                    children: o("PolarisAuthStrings").SIGN_UP_VALUE_PROP_HIGHLIGHT_PHOTOS
                })), s._param("videos", u.jsx("span", {
                    style: {
                        color: t
                    },
                    children: o("PolarisAuthStrings").SIGN_UP_VALUE_PROP_HIGHLIGHT_VIDEOS
                }))])
        }
    }

    function L(e) {
        var t = r("getRGBString_NOT_SSR_SAFE_DO_NOT_USE")("gradient-red"),
            n = r("getRGBString_NOT_SSR_SAFE_DO_NOT_USE")("gradient-pink");
        return R(t, n, e)
    }
    l.styles = c, l.SIGN_UP_VALUE_PROP_EVERYDAY_MOMENTS = m, l.SHARE_EVERYDAY_MOMENTS_FBT = p, l.WATCH_SEND_SHORT_VIDEOS = _, l.SEE_FRIENDS_CREATORS_UPDATES = f, l.FIND_SHARE_INTERESTS = g, l.COMMUNITY_Q_AND_A = h, l.MATCH_MUSIC_TO_MOMENTS = y, l.SAVE_CORE_MEMORIES = C, l.SHARE_WITH_CLOSE_FRIENDS = b, l.SPARK_DM_CONVERSATIONS = v, l.DROP_QUICK_NOTES = S, l.getLoginValuePropText = L
}), 226)
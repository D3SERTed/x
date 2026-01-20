__d("VideoPlayerAutoplayRulesProvider", ["FBLogger", "VideoPlayerViewabilityConstants", "createEvaluateVideoAutoplayIgnoreOnInvisibleRule", "createEvaluateVideoAutoplayIgnoreOnLowBandwidthRule", "createEvaluateVideoAutoplayPauseOnInvisibleRule", "createEvaluateVideoAutoplayPauseOnMutedInvisibleRule", "evaluateVideoAutoplayDefaultIgnoreRule", "evaluateVideoAutoplayIgnoreOnBackgroundedRule", "evaluateVideoAutoplayIgnoreOnBroadcastEndedRule", "evaluateVideoAutoplayIgnoreOnEndedRule", "evaluateVideoAutoplayIgnoreOnFrozenRule", "evaluateVideoAutoplayIgnoreOnUnmuteRule", "evaluateVideoAutoplayIgnoreOnUserPausedRule", "evaluateVideoAutoplayIgnoreOnUserPlayRule", "evaluateVideoAutoplayPauseOnAdInvisibleRule", "evaluateVideoAutoplayPauseOnAdMutedBackgroundedRule", "evaluateVideoAutoplayPauseOnBackgroundedRule", "evaluateVideoAutoplayPauseOnBackgroundedSubtreeRule", "evaluateVideoAutoplayPauseOnHiddenSubtreeRule", "evaluateVideoAutoplayPauseOnMutedBackgroundedRule"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d, m, p, _, f, g, h, y, C = 25e4,
        b = [e = r("evaluateVideoAutoplayIgnoreOnFrozenRule"), s = r("evaluateVideoAutoplayPauseOnAdInvisibleRule"), (u = r("createEvaluateVideoAutoplayPauseOnInvisibleRule"))((c = r("VideoPlayerViewabilityConstants")).DEFAULT_VIEWABILITY_PERCENTAGE_FOR_PAUSE), d = r("evaluateVideoAutoplayPauseOnAdMutedBackgroundedRule"), m = r("evaluateVideoAutoplayPauseOnHiddenSubtreeRule"), p = r("evaluateVideoAutoplayIgnoreOnUnmuteRule"), _ = r("evaluateVideoAutoplayIgnoreOnUserPausedRule"), f = r("evaluateVideoAutoplayIgnoreOnUserPlayRule"), g = r("evaluateVideoAutoplayIgnoreOnEndedRule")],
        v = [e, s, u(c.DEFAULT_VIEWABILITY_PERCENTAGE_FOR_PAUSE), (h = r("createEvaluateVideoAutoplayIgnoreOnLowBandwidthRule"))(C), y = r("evaluateVideoAutoplayPauseOnMutedBackgroundedRule"), m, p, _, f, g],
        S = [e, h(C), y, p, _, f, g],
        R = [e, u(c.DEFAULT_VIEWABILITY_PERCENTAGE_FOR_PAUSE), m, _, f, g],
        L = [e, s, d, m, h(C), _];
    L.push(u(c.DEFAULT_VIEWABILITY_PERCENTAGE_FOR_PAUSE)), L.push(r("evaluateVideoAutoplayIgnoreOnBroadcastEndedRule"));
    var E = L.slice(),
        k = [e, s, r("createEvaluateVideoAutoplayPauseOnMutedInvisibleRule")(.01), d, m, p, _, f, g].filter(Boolean),
        I = [e, u(c.DEFAULT_VIEWABILITY_PERCENTAGE_FOR_PAUSE), m, p, _, f, g],
        T = [e, u(c.DEFAULT_VIEWABILITY_PERCENTAGE_FOR_PAUSE), m, p, _, f, g],
        D = [e, s, d, m, p, _, f, g],
        x = [e, s, m, _, f, g],
        $ = [e, m, p, _, f, g],
        P = [e, m, p, _, f, g],
        N = [e, s, u(c.DEFAULT_VIEWABILITY_PERCENTAGE_FOR_PAUSE), d, p, _, f, g],
        M = [r("evaluateVideoAutoplayDefaultIgnoreRule")],
        w = [u(0)],
        A = [u(0)],
        F = [e, u(.25), r("evaluateVideoAutoplayPauseOnBackgroundedRule"), m, _, r("evaluateVideoAutoplayPauseOnBackgroundedSubtreeRule")],
        O = [e, m, _],
        B = [u(.25)],
        W = [e, y, m, p, _, f, g, u(0)],
        q = [y, m, p],
        U = [e, u(c.DEFAULT_VIEWABILITY_PERCENTAGE_FOR_PAUSE), y, r("evaluateVideoAutoplayPauseOnBackgroundedSubtreeRule"), m, p, _, f, g],
        V = [],
        H = [e, s, h(C), y, m, p, _, f, g],
        G = [e, m, u(0), p, _, f, g],
        z = [e, m, r("evaluateVideoAutoplayPauseOnBackgroundedSubtreeRule"), u(c.DEFAULT_VIEWABILITY_PERCENTAGE_FOR_PAUSE), p, _, f, g],
        j = [e, m, u(.25), p, _, f, g],
        K = [r("evaluateVideoAutoplayIgnoreOnBackgroundedRule"), r("createEvaluateVideoAutoplayIgnoreOnInvisibleRule")(0)],
        Q = {
            always_disable: M,
            barcelona_carousel: q,
            barcelona_feed: U,
            basic: b,
            bulletin: w,
            creator_studio: N,
            creator_studio_sliding_tray_rules: A,
            default_feed: v,
            dolly: W,
            focused_story_view: S,
            gif: R,
            igd_music_sticker: K,
            kadabra_lightbox_feed: z,
            kadabra_tile_feed: j,
            kds_video: G,
            live_producer: I,
            live_studio: T,
            music_at_post_level_experience: H,
            polaris_feed: F,
            polaris_grid: B,
            polaris_live: O,
            polaris_notes: V,
            stages: P,
            tournament_hero: D,
            watch_feed: E,
            watch_live_tab: k,
            wns: x,
            work_knowledge: $
        },
        X = function(t) {
            var e = Q[t];
            if (!e) throw r("FBLogger")("comet_video_player").mustfixThrow("Unknown VideoPlayerAutoplayRulesType passed to VideoPlayerAutoplayRulesProvider");
            return e
        };

    function Y(e) {
        return e
    }
    l.provideAutoplayRules = X, l.makeVideoPlayerAutoplayRules = Y
}), 98)
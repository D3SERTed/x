__d("usePolarisVideoPlayerShakaConfig", ["VideoPlayerConnectionQuality", "VideoPlayerOzWWWGlobalConfig", "VideoPlayerShakaConfig", "getPolarisOzConfigValues", "gkx", "oz-player/networks/OzBandwidthEstimator", "react-compiler-runtime", "shouldUseOzAddonFeatures", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.isAd,
            a = e.isLive,
            i = e.mediaSourceAPI,
            l;
        return t[0] !== n || t[1] !== a || t[2] !== i ? (l = function() {
            return new(r("VideoPlayerShakaConfig"))({
                connection_quality: o("VideoPlayerConnectionQuality").evaluate(s),
                content_category: "general",
                fbls_tier: "user",
                is_ad: n === !0,
                is_latency_sensitive_broadcast: !1,
                is_live: a === !0,
                is_spherical: !1,
                latency_level: "normal",
                player_format: "inline",
                servable_via_fmbs: !1,
                streaming_implementation: "default"
            }, {
                oz_www_enable_alternative_audio_tracks: !0,
                oz_www_enable_lip_sync_abr_select_quality: r("gkx")("7221"),
                oz_www_enable_managed_media_source: i === "mmse",
                oz_www_no_rep_to_switch_fallback_progressive: o("shouldUseOzAddonFeatures").shouldDashFallbackToProgressive(),
                oz_www_use_prefetch_cache: o("shouldUseOzAddonFeatures").shouldIGWebLOXPrefetchDash() || o("shouldUseOzAddonFeatures").shouldPrefetchDash()
            }, {
                contextSensitiveValues: {},
                staticValues: r("getPolarisOzConfigValues")()
            })
        }, t[0] = n, t[1] = a, t[2] = i, t[3] = l) : l = t[3], r("useStable")(l)
    }

    function s() {
        return r("oz-player/networks/OzBandwidthEstimator").getBandwidth(r("VideoPlayerOzWWWGlobalConfig"))
    }
    l.default = e
}), 98)
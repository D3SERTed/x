__d("IGVideoMetadataProvider", ["MediaPlaybackMetadataProvider", "pageID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return {
            getErrorMetadata: o("MediaPlaybackMetadataProvider").getSNAPLErrorMetadataCommon,
            getRequiredMetadata: function(t) {
                var e = t.coreVideoPlayerMetaData,
                    n = t.logDataAdditions,
                    a = t.loggingMetaData,
                    i = t.state,
                    l = o("MediaPlaybackMetadataProvider").getSNAPLRequiredMetadataCommon(i, e, a, n),
                    s = babelHelpers.extends({}, l, {
                        browser_tab_id: r("pageID"),
                        encrypted_logging_policy: n.encrypted_logging_policy,
                        nav_chain: n.nav_chain,
                        persistent_id: n.persistent_id,
                        sessionizer_nav_chain: void 0
                    });
                return s
            },
            getTagMetadata: function(t) {
                var e, n = t.coreVideoPlayerMetaData,
                    r = t.logDataAdditions,
                    a = t.loggingMetaData,
                    i = t.state,
                    l = o("MediaPlaybackMetadataProvider").getSNAPLTagMetadataCommon(i, n, a),
                    s = babelHelpers.extends({}, l, {
                        audio_derived_content_id: r.audio_derived_content_id,
                        is_auto_advanced: r.is_auto_advanced,
                        nav_chain: (e = r.nav_chain) != null ? e : "",
                        story_reel_position: r.story_reel_position,
                        story_reel_size: r.story_reel_size
                    });
                return s
            }
        }
    }
    l.createIGVideoMetadataProvider = e
}), 98)
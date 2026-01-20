__d("shouldUseOzOnPolaris", ["InstagramODS", "PolarisVideoUA", "memoizeWithArgs", "polarisManifestHasUnsupportedCodecs"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n;
        return o("PolarisVideoUA").doesPlatformSupportDash() || (n = "oz_player_browser_version_failed"), r("polarisManifestHasUnsupportedCodecs")(e, t) && (n = "oz_player_manifest_has_unsupported_codecs"), (t === "mmse" && !window.ManagedMediaSource || t !== "mmse" && !window.MediaSource) && (n = "oz_player_media_source_failed"), window.fetch || (n = "oz_player_no_fetch_failed"), window.ReadableStream || (n = "oz_player_no_readable_stream_failed"), n ? (r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.polaris_video_x." + n), !1) : (r("InstagramODS").incr("web.polaris_video_x.oz_compatible"), !0)
    }
    var s = r("memoizeWithArgs")(function(t, n) {
            return e(t, n)
        }, function(e, t) {
            return JSON.stringify(e != null ? e : null) + ":" + JSON.stringify(t)
        }),
        u = s;
    l.default = u
}), 98)
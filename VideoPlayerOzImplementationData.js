__d("VideoPlayerOzImplementationData", ["err", "getAvailableMimeCodecsFromDashManifest"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.canUseOz,
            n = e.dashManifestUrl,
            o = e.dashManifestUrlOverride_DO_NOT_USE,
            a = e.dashManifestXmlString,
            i = e.experimentationConfig,
            l = e.initialAudioUserPreferredLanguage,
            s = e.initiateLivePlaybackFromStart,
            u = e.minQualityPreference;
        if (t !== !0) {
            var c = r("err")("canUseOz=" + String(t));
            return c.name = "GotCanUseOz/" + String(t), c
        }
        var d = o != null || a == null || a === "" ? null : a,
            m = o != null ? o : n == null || n === "" ? null : n;
        if (d == null && m == null) {
            var p = r("err")("Got no manifest XML and no URL to it");
            return p.name = "GotNoManifestOrURL", p
        }
        var _ = i.getBool("enable_managed_media_source", !1);
        if (_) {
            if (!window.ManagedMediaSource) {
                var f = r("err")("window.ManagedMediaSource is missing");
                return f.name = "GotMissingManagedMediaSourceAPI", f
            }
        } else if (!window.MediaSource) {
            var g = r("err")("window.MediaSource is missing");
            return g.name = "GotMissingMediaSourceAPI", g
        }
        if (d != null) {
            var h = r("getAvailableMimeCodecsFromDashManifest")(d, _).filter(function(e) {
                    return e.isRequiredForPlayback
                }),
                y = h.filter(function(e) {
                    return !e.isTypeSupported
                });
            if (y.length > 0) {
                var C = r("err")("%s out of %s codecs in DASH manifest required for playback are unsupported: %s", String(y.length), String(h.length), h.map(function(e) {
                    return e.mimeType + "/" + e.codecs + "=" + (e.isTypeSupported ? "yes" : "no")
                }).join(", "));
                return C.name = "GotManifestWithUnsupportedCodecs", C
            }
        }
        return {
            experimentationConfig: i,
            initialAudioUserPreferredLanguage: l != null ? l : null,
            initialVideoVariant: {
                lang: l != null ? l : null,
                role: null
            },
            initiateLivePlaybackFromStart: s != null ? s : !1,
            manifest: d,
            manifestUrl: m,
            minQualityPreference: u != null ? u : null
        }
    }
    l.makeOzImplementationData = e
}), 98)
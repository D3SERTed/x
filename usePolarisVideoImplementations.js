__d("usePolarisVideoImplementations", ["PolarisLocales", "cr:12193", "cr:12194", "prepareVideoPlayerImplementations", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = (u || (u = o("react"))).useMemo,
        d = (e = (s = n("cr:12193")) != null ? s : n("cr:12194")) != null ? e : null;

    function m(e) {
        var t = e.dashInfo,
            n = e.hdSrc,
            o = e.isAd,
            a = e.isLive,
            i = e.sdSrc,
            l = d == null ? void 0 : d({
                dashInfo: t,
                isAd: o,
                isLive: a
            }),
            s = l != null && (l == null ? void 0 : l.isOzSupported),
            u = l == null ? void 0 : l.videoPlayerConfig,
            m = r("PolarisLocales").language_code,
            p = /([a-zA-Z]{2})/i.exec(m),
            _ = c(function() {
                return r("prepareVideoPlayerImplementations")({
                    browserNativeHdSrcPreferred: !0,
                    browserNativeHdUrl: n,
                    browserNativeSdUrl: i,
                    canUseOz: (t == null ? void 0 : t.isDashEligible) && s,
                    dashManifestUrl: t == null ? void 0 : t.videoDashUrl,
                    dashManifestXmlString: t == null ? void 0 : t.videoDashManifest,
                    initialAudioUserPreferredLanguage: p != null ? p[0] : null,
                    minQualityPreference: null,
                    nextgendashAvailability: a === !0 ? "UNAVAILABLE_FROM_JS_NOT_DESIRED" : "AVAILABLE",
                    videoPlayerShakaConfig: u != null ? u : null
                })
            }, [t, n, a, s, p, i, u]);
        return l != null && _.implementations.filter(function(e) {
            return e.typename === "VideoPlayerOzImplementation"
        }).length > 0 && l.polarisLoxDashPrefetch(), _.implementations
    }
    l.default = m
}), 98)
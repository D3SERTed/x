__d("prepareVideoPlayerImplementations", ["CometVideoPlayerVideoDeliveryResponse", "ErrorMetadata", "VideoPlayerOzImplementationData", "VideoPlayerOzWWWConfig", "VideoPlayerProgressiveImplementationData", "VideoPlayerProgressiveImplementationV2.react", "VideoPlayerShakaConfig", "cr:12258", "cr:1775", "cr:1980", "cr:592", "cr:7519", "err", "getErrorSafe", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (e = n("cr:12258")) != null ? e : n("cr:1775"),
        c = (s = n("cr:7519")) == null ? void 0 : s.makeNextgendashEngineData;
    u == null || u({
        clearPrefetchQueue: !1,
        deprioritizeCurrentPrefetchTasks: r("gkx")("10183"),
        preventFetchDemandStart: r("gkx")("20702")
    });

    function d(e) {
        var t = e.browserNativeHdSrcPreferred,
            a = e.browserNativeHdUrl,
            i = e.browserNativeSdUrl,
            l = e.canUseOz,
            s = e.dashManifestUrl,
            u = e.dashManifestUrlOverride_DO_NOT_USE,
            d = e.dashManifestXmlString,
            m = e.initialAudioUserPreferredLanguage,
            p = e.initiateLivePlaybackFromStart,
            _ = e.isBroadcast,
            f = e.isLiveStreaming,
            g = e.isSpherical,
            h = e.minQualityPreference,
            y = e.minQualityPreferenceOverrideFromProductSurface,
            C = e.nextgendashAvailability,
            b = e.preferBrowserNativeImplementation,
            v = e.sphericalVideoFallbackHdUrl,
            S = e.sphericalVideoFallbackSdUrl,
            R = e.videoDeliveryResponseResult,
            L = e.videoFBID,
            E = e.videoPlayerShakaConfig,
            k = [],
            I = [],
            T = r("gkx")("8034"),
            D = null,
            x = null,
            $ = null,
            P = null,
            N = [],
            M = [],
            w = [],
            A = [],
            F = [];
        if (R != null) {
            var O = o("CometVideoPlayerVideoDeliveryResponse").processVideoDeliveryResponseResult(R, T);
            $ = O.browserNativeHdUrl, P = O.browserNativeSdUrl, M = O.dashManifestDeliveryFailures, x = O.dashManifestUrl, w = O.dashManifestUrlDeliveryFailures, D = O.dashManifestXmlString, F = O.hlsDeliveryFailures, A = O.progressiveDeliveryFailures, N = O.videoDeliveryResponseAPIFailures
        } else D = d != null ? d : null, x = s != null ? s : null, $ = a != null ? a : null, P = i != null ? i : null;
        if (g === !0 && ($ = v != null ? v : $, P = S != null ? S : P), b !== !0) {
            if (c && n("cr:592") && N.length === 0 && (M.length === 0 || w.length === 0 || x != null || D != null)) {
                var B = c({
                    canUseOz: l,
                    dashManifestUrl: x,
                    dashManifestUrlOverride_DO_NOT_USE: u,
                    dashManifestXmlString: D,
                    experimentationConfig: new(r("VideoPlayerShakaConfig")),
                    initialAudioUserPreferredLanguage: m,
                    minQualityPreference: h,
                    nextgendashAvailability: C
                });
                B instanceof Error ? I.push(["VideoPlayerNextgendashImplementation", B]) : k.push({
                    Component: n("cr:592"),
                    data: B,
                    typename: "VideoPlayerNextgendashImplementation"
                })
            }
            if (n("cr:1980") != null && N.length === 0 && (M.length === 0 || w.length === 0 || x != null || D != null)) {
                var W = o("VideoPlayerOzImplementationData").makeOzImplementationData({
                    canUseOz: l,
                    dashManifestUrl: x,
                    dashManifestUrlOverride_DO_NOT_USE: u,
                    dashManifestXmlString: D,
                    experimentationConfig: new(r("VideoPlayerOzWWWConfig"))(E != null ? E : new(r("VideoPlayerShakaConfig"))),
                    initialAudioUserPreferredLanguage: m,
                    initiateLivePlaybackFromStart: p,
                    minQualityPreference: h
                });
                W instanceof Error ? I.push(["VideoPlayerOzImplementation", W]) : k.push({
                    Component: n("cr:1980"),
                    data: W,
                    typename: "VideoPlayerOzImplementation"
                })
            }
        } else {
            var q = r("err")("preferBrowserNativeImplementation=" + String(b));
            q.name = "VideoImplementationsPreferBrowserNative", c && n("cr:592") && I.push(["VideoPlayerNextgendashImplementation", q]), I.push(["VideoPlayerOzImplementation", q])
        }
        if (N.length === 0 && (A.length === 0 || $ != null || P != null)) {
            var U = y != null ? y : h,
                V = o("VideoPlayerProgressiveImplementationData").makeProgressiveImplementationData({
                    hdSrc: $,
                    hdSrcPreferred: r("gkx")("24369") || t === !0 || U === "HD" || U === "UHD",
                    sdSrc: P
                });
            V instanceof Error ? I.push(["VideoPlayerProgressiveImplementation", V]) : k.push({
                Component: r("VideoPlayerProgressiveImplementationV2.react"),
                data: V,
                typename: "VideoPlayerProgressiveImplementation"
            })
        }
        var H = k.length === 0,
            G = [];
        G.push.apply(G, N), G.push.apply(G, M), G.push.apply(G, w), G.push.apply(G, A), G.push.apply(G, F), G.push.apply(G, I.map(function(e) {
            var t, n, o = e[0],
                a = e[1],
                i = r("getErrorSafe")(a),
                l = o.replace(/^VideoPlayer/, "").replace(/(Implementation)|(Engine)$/, "") + "Engine",
                s = r("err").apply(void 0, ["Cannot use " + l + " / " + ((t = i.messageFormat) != null ? t : i.message)].concat(i.messageFormat != null ? (n = i.messageParams) != null ? n : [] : []));
            return s.name = "VideoPlayerCannotUse" + l + "/" + i.name, s
        }));
        var z = null;
        if (H || r("gkx")("24370") && G.length > 0) {
            for (var j, K = new Map, Q = 0; Q < G.length; ++Q) {
                var X, Y = G[Q],
                    J = Y.name + ": " + ((X = Y.messageFormat) != null ? X : Y.message);
                K.has(J) || K.set(J, Y)
            }
            for (var Z = Array.from(K.values()), ee = [], te = [], ne = [], re = 0; re < Z.length; ++re) {
                var oe, ae = Z[re];
                ee.push(ae.name), te.push((oe = ae.messageFormat) != null ? oe : ae.message), ae.messageFormat != null && ae.messageParams != null && ne.push.apply(ne, ae.messageParams)
            }
            z = r("err").apply(void 0, [(H ? g === !0 ? "Cannot play 360 video: " : "Cannot play video: " : g === !0 ? "Warning for 360 video: " : "Warning: ") + te.join(" ++ ")].concat(ne)), z.name = ee.join("++"), z.type = H ? "fatal" : "warn", z.project = "comet_video_player";
            var ie = (j = z.metadata) != null ? j : new(r("ErrorMetadata"));
            if (z.metadata = ie, L != null && ie.addEntry("COMET_VIDEO", "VIDEO_ID", String(L)), ie.addEntry("COMET_VIDEO", "VIDEO_IMPLEMENTATION_DEBUG_DATA", JSON.stringify({
                    isBroadcast: _,
                    isLiveStreaming: f,
                    isSpherical: g
                })), H) throw z
        }
        return {
            implementations: k,
            warning: z
        }
    }
    l.default = d
}), 98)
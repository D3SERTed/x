__d("PolarisVideo.react", ["CometVideoPlayerLoggingConfigForPolaris", "IGNavChain", "PolarisContainerModuleUtils", "PolarisRoutePropUtils", "PolarisVideoHelpers", "VideoPlayerErrorBoundary.react", "VideoPlayerSurface.react", "VideoPlayerX.react", "computeAspectRatio", "cr:2424", "defaultErrorBoundaryFallback", "react", "react-compiler-runtime", "usePolarisAnalyticsContext", "usePolarisGetDashInfo", "usePolarisVideoImplementations", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;
    n("cr:2424") == null || n("cr:2424")({
        clearPrefetchQueue: !1,
        deprioritizeCurrentPrefetchTasks: !0,
        preventFetchDemandStart: !1
    });

    function c(e) {
        var t, n = o("react-compiler-runtime").c(44),
            a = e.adInfo,
            i = e.alt,
            l = e.autoplay,
            c = e.canAutoplay,
            m = e.children,
            p = e.dashInfo,
            _ = e.hdSrc,
            f = e.isAd,
            g = e.isLive,
            h = e.loopCount,
            y = e.mediaId,
            C = e.originalHeight,
            b = e.originalWidth,
            v = e.ownerId,
            S = e.poster,
            R = e.renderVideoPixelsFit,
            L = e.sdSrc,
            E = e.seoWebCrawlerLookasideUrl,
            k = e.trackingToken,
            I = r("usePolarisGetDashInfo")(p),
            T;
        n[0] !== I || n[1] !== _ || n[2] !== f || n[3] !== g || n[4] !== L ? (T = {
            dashInfo: I,
            hdSrc: _,
            isAd: f,
            isLive: g,
            sdSrc: L
        }, n[0] = I, n[1] = _, n[2] = f, n[3] = g, n[4] = L, n[5] = T) : T = n[5];
        var D = r("usePolarisVideoImplementations")(T),
            x;
        n[6] !== l || n[7] !== c ? (x = o("PolarisVideoHelpers").getVideoPlayerAutoplayProps(l, c), n[6] = l, n[7] = c, n[8] = x) : x = n[8];
        var $ = x,
            P;
        n[9] !== C || n[10] !== b ? (P = r("computeAspectRatio")(b, C), n[9] = C, n[10] = b, n[11] = P) : P = n[11];
        var N = P,
            M = r("usePolarisAnalyticsContext")(),
            w = r("useStable")(d),
            A = u(o("PolarisRoutePropUtils").PolarisRoutePropContext),
            F;
        n[12] !== (A == null ? void 0 : A.routePropQE) ? (F = A == null ? void 0 : A.routePropQE.getBool("is_ssr_enabled"), n[12] = A == null ? void 0 : A.routePropQE, n[13] = F) : F = n[13];
        var O = F,
            B;
        n[14] !== (A == null ? void 0 : A.routeProp) ? (B = A == null ? void 0 : A.routeProp.getString("general_uuid"), n[14] = A == null ? void 0 : A.routeProp, n[15] = B) : B = n[15];
        var W = B,
            q;
        n[16] !== g ? (q = o("CometVideoPlayerLoggingConfigForPolaris").createCometVideoPlayerLoggingConfigForPolaris(g), n[16] = g, n[17] = q) : q = n[17];
        var U;
        n[18] !== M ? (U = o("PolarisContainerModuleUtils").getContainerModule(M), n[18] = M, n[19] = U) : U = n[19];
        var V = (t = a == null ? void 0 : a.tracking_token) != null ? t : k,
            H = a ? "paid" : "organic",
            G;
        n[20] !== w || n[21] !== v || n[22] !== U || n[23] !== V || n[24] !== H ? (G = {
            author_id: v,
            current_watching_module: U,
            nav_chain: w,
            tracking_token: V,
            tracking_type: H
        }, n[20] = w, n[21] = v, n[22] = U, n[23] = V, n[24] = H, n[25] = G) : G = n[25];
        var z = O && W != null ? y + W : void 0,
            j;
        n[26] !== m ? (j = m != null ? m : s.jsx(r("VideoPlayerSurface.react"), {}), n[26] = m, n[27] = j) : j = n[27];
        var K;
        return n[28] !== i || n[29] !== $ || n[30] !== D || n[31] !== g || n[32] !== O || n[33] !== h || n[34] !== y || n[35] !== S || n[36] !== R || n[37] !== E || n[38] !== G || n[39] !== z || n[40] !== j || n[41] !== q || n[42] !== N ? (K = s.jsx(r("VideoPlayerX.react"), babelHelpers.extends({
            alt: i,
            bypassUseCometSizeError: O,
            disableLoadingIndicator: !0,
            doNotRenderErrorBoundaryIUnderstandIMustProvideMyOwn: !0,
            implementations: D,
            isLiveStreaming: g,
            loggingConfig: q,
            loggingToSNAPLAdditionalData: G,
            loopCount: h,
            portalingEnabled: !1,
            poster: S,
            preloadForProgressiveDisabled: !0,
            renderVideoPixelsFit: R,
            seoWebCrawlerLookasideUrl: E,
            subOrigin: "inline",
            videoFBID: y,
            videoPixelsAspectRatio: N,
            videoPlayerUniqueIDOverride: z
        }, $, {
            children: j
        })), n[28] = i, n[29] = $, n[30] = D, n[31] = g, n[32] = O, n[33] = h, n[34] = y, n[35] = S, n[36] = R, n[37] = E, n[38] = G, n[39] = z, n[40] = j, n[41] = q, n[42] = N, n[43] = K) : K = n[43], K
    }

    function d() {
        var e;
        return (e = r("IGNavChain").getInstance()) == null ? void 0 : e.getNavChainForSend()
    }

    function m(e) {
        return s.jsx(r("VideoPlayerErrorBoundary.react"), {
            description: "PolarisVideoX",
            fallback: r("defaultErrorBoundaryFallback"),
            children: s.jsx(c, babelHelpers.extends({}, e))
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)
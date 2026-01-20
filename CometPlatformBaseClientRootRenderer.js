__d("CometPlatformBaseClientRootRenderer", ["Bootloader", "CometClientRootRendererSSRUtils", "CometOrigin", "CometPreloaderInit", "CometVisualCompletion", "cr:5473", "justknobx", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.additionalRoots,
            n = e.buildRootComponent,
            a = e.config,
            i = e.expectedPreloaders,
            l = e.initClient,
            u = e.rootElementID,
            d = e.ssrEnabled,
            m = e.traceAPI;
        t && r("justknobx")._("3805") && r("Bootloader").markComponentsAsImmediate(t.map(function(e) {
            return e.getModuleId()
        }));
        var p = a.decorateTraceAPI,
            _ = a.initClientAndServer,
            f = a.initDarkMode,
            g = a.removeSplashScreen,
            h = a.strictModeEnabled,
            y = h === void 0 ? !0 : h;
        c(m), o("CometOrigin").setCometOrigin(window.location.origin), f != null && f(), o("CometPreloaderInit").initPreloaders(i), _ && _(), l();
        var C = n();
        m.addMarkerPoint("reactStart", "AppTiming"), m.addMetadata("reactVersion", s.version), p && p(m), o("CometClientRootRendererSSRUtils").initReactRenderWithSSR({
            CometVisualCompletion: r("CometVisualCompletion"),
            removeSplashScreen: g,
            rootComponent: s.jsx(C, {}),
            rootElementID: u,
            rootOptions: {
                unstable_strictMode: y
            },
            ssrEnabled: d,
            traceAPI: m
        })
    }

    function c(e) {
        e.onVcMetricsComplete(function(e, t) {
            var r;
            n("cr:5473") != null && t && !(e.wasCanceled || ((r = e.annotations.int) == null ? void 0 : r.aborted) === 1) && n("cr:5473").detect(t)
        })
    }
    l.initClientRender = u
}), 98)
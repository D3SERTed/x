__d("IGWebBloksEnvironment", ["CAAWebBloksEnvironmentConfigDynamic", "CDSWebBloksEnvironmentConfigDynamic", "CDSWebBloksOptimisticFonts", "IGCAAWebBloksEnvironmentConfigDynamic", "IGWebBloksContainerConfigs", "IGWebBloksExtensionHandlers", "IgWebWebBloksActions", "IgWebWebBloksScreenQueryRootTemplate", "WebBloksEnvironment", "WebBloksFontOverrides", "WebBloksHasteEnvironmentDynamic", "WebBloksUtils", "igWebTraversalKeys"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
        return o("WebBloksHasteEnvironmentDynamic").createWebBloksHasteEnvironment.apply(void 0, [{
            actions: o("IgWebWebBloksActions").ACTIONS,
            containerConfigs: o("IGWebBloksContainerConfigs").CONTAINER_CONFIGS,
            disableHistoryStack: !0,
            extensionHandlers: o("IGWebBloksExtensionHandlers").EXTENSION_HANDLERS,
            fontFamilyMappings: babelHelpers.extends({}, o("WebBloksFontOverrides").WBLOKS_RESET_FDS_FONTS, o("CDSWebBloksOptimisticFonts").OPTIMISTIC_WEB_FONT_MAPPINGS),
            screenQueryTemplate: o("WebBloksUtils").cast(o("IgWebWebBloksScreenQueryRootTemplate").TEMPLATE),
            traversalKeys: r("igWebTraversalKeys")
        }, o("CDSWebBloksEnvironmentConfigDynamic").CDS_ENVIRONMENT_CONFIG, o("CAAWebBloksEnvironmentConfigDynamic").CAA_ENVIRONMENT_CONFIG, o("IGCAAWebBloksEnvironmentConfigDynamic").IGCAA_ENVIRONMENT_CONFIG].concat(t))
    }

    function s() {
        for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
        return o("WebBloksEnvironment").useWebBloksEnvironmentStore(function() {
            return e.apply(void 0, n)
        })
    }
    l.createIGWebBloksEnvironment = e, l.useIGBloksEnvironment = s
}), 98)
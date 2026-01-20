__d("PolarisCacheHelpers", ["FBLogger", "PolarisDirectConstants", "PolarisEntrypointHelper", "PolarisIGTheme.react", "PolarisWebStorage", "asyncToGeneratorRuntime", "cr:6115"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = r("PolarisWebStorage").getLocalStorage();
        if (t) try {
            t.removeItem(e)
        } catch (t) {
            r("FBLogger")("ig_web").mustfix("Unable to remove %s from local storage", e)
        }
    }

    function s() {
        return u.apply(this, arguments)
    }

    function u() {
        return u = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            e(o("PolarisDirectConstants").HAS_INTEROP_UPGRADED), e(o("PolarisIGTheme.react").IG_THEME_LOCAL_STORAGE_KEY), yield o("PolarisEntrypointHelper").clearSharedDataCache(), (n("cr:6115") == null ? void 0 : n("cr:6115").logout) != null && (yield n("cr:6115").logout())
        }), u.apply(this, arguments)
    }
    l.clearAllCaches = s
}), 98)
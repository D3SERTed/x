__d("useIGDChatTabsEntrypointUrl.react", ["CometRouteURL", "PolarisRoutes", "usePolarisIsOnReelsPage"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("CometRouteURL").useRouteURL(),
            t = r("usePolarisIsOnReelsPage")();
        return t ? o("PolarisRoutes").POLARIS_CLIPS_TAB_PAGE_PATH : e
    }
    l.default = e
}), 98)
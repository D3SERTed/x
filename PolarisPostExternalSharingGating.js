__d("PolarisPostExternalSharingGating", ["CometRouteParams", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = r("usePolarisPageID")(),
            t = o("CometRouteParams").useRouteParams();
        return e === "postPage" && t.l === 1
    }
    l.useHidePostPageUpsellForPerfBoundaryTest = e
}), 98)
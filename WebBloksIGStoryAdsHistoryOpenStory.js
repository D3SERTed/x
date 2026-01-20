__d("WebBloksIGStoryAdsHistoryOpenStory", ["PolarisNavigationUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r, a, i) {
        var l = JSON.parse(i),
            s = l.items[0],
            u = s.user.username,
            c = s.id.search("_"),
            d = s.id.substring(0, c);
        if (u != null && d != null) {
            var m = "/stories/" + u + "/" + d + "/";
            o("PolarisNavigationUtils").openURLWithFullPageReload(m, {
                openInNewTab: !0
            })
        }
    }
    l.default = e
}), 98)
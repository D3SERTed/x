__d("subscribeToPolarisRelayMedia", ["PolarisPostActionPostLoadedV2", "PolarisPostRootQuery", "buildSubscriptionForQuery"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        var r, a = e == null || (r = e.xdt_api__v1__media__shortcode__web_info) == null || (r = r.items) == null ? void 0 : r[0];
        if (!(a == null || a.code == null)) {
            t({
                currentPostId: a.pk,
                shortcode: a.code,
                type: "POST_PAGE_LOADING"
            });
            var i = new Set(n().ads.feed.keys());
            t(o("PolarisPostActionPostLoadedV2").postLoadedV2(a, a.code, i))
        }
    }

    function s(t, n, a, i, l) {
        var s = null;
        l.listen(function() {
            var i = l.getCurrentRouterState().routeKey;
            if (s !== i) {
                s = i;
                var u = l.getCurrentRouterState(),
                    c = u.main.route,
                    d = c.params,
                    m = c.tracePolicy;
                d.shortcode == null || m !== "polaris.postPage" || d.viewer === !0 || o("buildSubscriptionForQuery").buildSubscriptionForQuery(t, n, a, r("PolarisPostRootQuery"), e, {
                    shortcode: d.shortcode
                })
            }
        });
        var u = i.params.shortcode;
        return o("buildSubscriptionForQuery").buildSubscriptionForQuery(t, n, a, r("PolarisPostRootQuery"), e, {
            shortcode: u
        })
    }
    l.default = s
}), 98)
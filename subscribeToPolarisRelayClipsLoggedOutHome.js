__d("subscribeToPolarisRelayClipsLoggedOutHome", ["PolarisClipsHomeLoggedOutRootFragment", "PolarisClipsHomeLoggedOutRootQuery", "PolarisPostActionPostLoadedV2", "buildSubscriptionForQuery", "getPolarisPostIdFromNativeId"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set,
        s = 8,
        u = "same_author";

    function c(e, t, n) {
        var a = n().posts;
        if ((e == null ? void 0 : e.xdt_api__v1__clips__clips_on_logged_out_connection_v2) != null) {
            var i = e.xdt_api__v1__clips__clips_on_logged_out_connection_v2.edges.map(function(e) {
                return e.node.media
            });
            i.forEach(function(e) {
                var n = r("getPolarisPostIdFromNativeId")(e == null ? void 0 : e.id);
                a.byId.get(n) == null && t(o("PolarisPostActionPostLoadedV2").postLoadedV2([e], e.code))
            })
        }
    }

    function d(t, n, a, i) {
        function l() {
            var l, d = i.getCurrentRouterState().main.route,
                m = d.rootView,
                p = d.tracePolicy,
                _ = ((l = m.props) == null ? void 0 : l.media_id) || null;
            p !== "polaris.reelsTab" || e.has(_) || (o("buildSubscriptionForQuery").buildSubscriptionForFragment(t, n, a, r("PolarisClipsHomeLoggedOutRootQuery"), r("PolarisClipsHomeLoggedOutRootFragment"), c, {
                data: {
                    chaining_mode: u,
                    clips_media_id: _,
                    page_size: s
                }
            }), e.add(_))
        }
        i.listen(l), l()
    }
    l.default = d
}), 98)
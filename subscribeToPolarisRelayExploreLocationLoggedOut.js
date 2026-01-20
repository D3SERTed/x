__d("subscribeToPolarisRelayExploreLocationLoggedOut", ["PolarisExploreLocationsContainerQuery.graphql", "PolarisLocationActions", "buildSubscriptionForQuery"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n, r = e == null || (n = e.xdt_location_get_web_info) == null || (n = n.native_location_data) == null ? void 0 : n.location_info;
        if (r != null) {
            var a = r == null ? void 0 : r.name,
                i = r == null ? void 0 : r.location_id;
            a != null && i != null && t(o("PolarisLocationActions").loadLocationPageName(a, i))
        }
    }

    function s(t, n, a, i) {
        function l() {
            var l, s = i.getCurrentRouterState(),
                u = s.main.route,
                c = u.params,
                d = u.rootView,
                m = u.tracePolicy;
            m === "polaris.locationPage" && o("buildSubscriptionForQuery").buildSubscriptionForQuery(t, n, a, r("PolarisExploreLocationsContainerQuery.graphql"), e, {
                location_id_str: c.location_id,
                show_nearby: ((l = d.props) == null ? void 0 : l.isRedesignEnabled) === !0
            })
        }
        i.listen(l), l()
    }
    l.default = s
}), 98)
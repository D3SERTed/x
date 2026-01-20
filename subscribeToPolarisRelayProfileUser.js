__d("subscribeToPolarisRelayProfileUser", ["PolarisProfilePageContentQuery", "buildSubscriptionForQuery", "syncPolarisRelayProfileUser"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set;

    function s(t, n, a, i) {
        function l(e) {
            r("syncPolarisRelayProfileUser")(e, n)
        }

        function s() {
            var s, u = i.getCurrentRouterState().main.route,
                c = u.rootView,
                d = u.tracePolicy,
                m = (s = c.props) == null ? void 0 : s.id;
            m == null || d !== "polaris.profilePage" || e.has(m) || (o("buildSubscriptionForQuery").buildSubscriptionForQuery(t, n, a, r("PolarisProfilePageContentQuery"), l, {
                enable_integrity_filters: !0,
                id: m,
                render_surface: "PROFILE"
            }), e.add(m))
        }
        i.listen(s), s()
    }
    l.default = s
}), 98)
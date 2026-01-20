__d("subscribeToPolarisRelayProfileUserTimeline", ["PolarisProfilePostsQuery", "PolarisProfilePostsTabContentFragment", "buildSubscriptionForQuery", "syncPolarisRelayProfileUserTimeline"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set;

    function s(t, n, a, i) {
        function l(e) {
            var t, o = (t = i.getCurrentRouterState().main.route.rootView.props) == null ? void 0 : t.id;
            r("syncPolarisRelayProfileUserTimeline")(e, n, o)
        }

        function s() {
            var s = i.getCurrentRouterState().main.route,
                u = s.params,
                c = s.tracePolicy,
                d = u.username;
            d == null || c !== "polaris.profilePage" || e.has(d) || (o("buildSubscriptionForQuery").buildSubscriptionForFragment(t, n, a, r("PolarisProfilePostsQuery"), r("PolarisProfilePostsTabContentFragment"), l, {
                username: d
            }), e.add(d))
        }
        i.listen(s), s()
    }
    l.default = s
}), 98)
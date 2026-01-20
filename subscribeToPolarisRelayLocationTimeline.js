__d("subscribeToPolarisRelayLocationTimeline", ["PolarisLocationPageTabContentFragment", "PolarisLocationPageTabContentQuery", "buildSubscriptionForQuery", "syncPolarisRelayLocationTimeline"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set;

    function s(t, n, a, i) {
        function l(e) {
            r("syncPolarisRelayLocationTimeline")(e, n)
        }

        function s() {
            var s = i.getCurrentRouterState(),
                u = s.main.route.tracePolicy,
                c = s.main.route.params.location_id;
            c == null || u !== "polaris.locationPage" || e.has(c) || (o("buildSubscriptionForQuery").buildSubscriptionForFragment(t, n, a, r("PolarisLocationPageTabContentQuery"), r("PolarisLocationPageTabContentFragment"), l, {
                location_id: c,
                tab: "ranked"
            }), o("buildSubscriptionForQuery").buildSubscriptionForFragment(t, n, a, r("PolarisLocationPageTabContentQuery"), r("PolarisLocationPageTabContentFragment"), l, {
                location_id: c,
                tab: "recent"
            }), e.add(c))
        }
        i.listen(s), s()
    }
    l.default = s
}), 98)
__d("subscribeToPolarisRelayUserHighlights", ["PolarisProfileStoryHighlightsTrayContentFragment", "PolarisProfileStoryHighlightsTrayContentQuery", "buildSubscriptionForQuery", "syncPolarisRelayUserHighlights"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set;

    function s(t, n, a, i) {
        function l(e) {
            var t, o = (t = i.getCurrentRouterState().main.route.rootView.props) == null ? void 0 : t.id;
            r("syncPolarisRelayUserHighlights")(e, n, o)
        }

        function s() {
            var s, u = i.getCurrentRouterState().main.route,
                c = u.rootView,
                d = u.tracePolicy,
                m = (s = c.props) == null ? void 0 : s.id;
            m == null || d !== "polaris.profilePage" || e.has(m) || (o("buildSubscriptionForQuery").buildSubscriptionForFragment(t, n, a, r("PolarisProfileStoryHighlightsTrayContentQuery"), r("PolarisProfileStoryHighlightsTrayContentFragment"), l, {
                user_id: m
            }), e.add(m))
        }
        i.listen(s), s()
    }
    l.default = s
}), 98)
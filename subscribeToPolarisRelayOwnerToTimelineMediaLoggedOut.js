__d("subscribeToPolarisRelayOwnerToTimelineMediaLoggedOut", ["PolarisOwnerToTimelineMediaLoggedOutFragment.graphql", "PolarisOwnerToTimelineMediaLoggedOutQuery", "PolarisPostActionPostLoadedV2", "buildSubscriptionForQuery"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        if ((e == null ? void 0 : e.xdt_get_owner_to_timeline_media_logged_out) != null) {
            var n = e.xdt_get_owner_to_timeline_media_logged_out.edges.map(function(e) {
                return e.node
            });
            n.length && t(o("PolarisPostActionPostLoadedV2").postLoadedV2(n))
        }
    }

    function s(t, n, a, i) {
        function l() {
            var l, s, u, c, d = i.getCurrentRouterState().main.route,
                m = d.rootView,
                p = d.tracePolicy,
                _ = (l = m.props) == null ? void 0 : l.owner_id,
                f = (s = m.props) == null ? void 0 : s.media_id,
                g = (u = m.props) == null ? void 0 : u.number_of_preloaded_posts_in_timeline,
                h = m == null || (c = m.props) == null ? void 0 : c.crawler_related_content_media_ids;
            p === "polaris.postPage" && o("buildSubscriptionForQuery").buildSubscriptionForFragment(t, n, a, r("PolarisOwnerToTimelineMediaLoggedOutQuery"), r("PolarisOwnerToTimelineMediaLoggedOutFragment.graphql"), e, {
                additional_media_to_fetch: h,
                first: g,
                media_id_to_filter: f,
                owner_id: _
            })
        }
        i.listen(l), l()
    }
    l.default = s
}), 98)
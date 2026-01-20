__d("subscribeToPolarisRelayLoggedOutPostAYML", ["PolarisAYMLFollowChainingListLoggedOutQuery.graphql", "buildSubscriptionForQuery"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, a) {
        function i() {
            var i, l = a.getCurrentRouterState().main.route,
                s = l.rootView,
                u = l.tracePolicy,
                c = (i = s.props) == null ? void 0 : i.owner_id;
            if (u !== "polaris.postPage") return;

            function d(e) {
                var n;
                (e == null || (n = e.xdt_ayml_logged_out) == null ? void 0 : n.users) != null && t({
                    type: "AYML_FOLLOW_CHAINING_LIST_LOADED",
                    userID: c != null ? c : "",
                    users: e == null ? void 0 : e.xdt_ayml_logged_out.users
                })
            }
            o("buildSubscriptionForQuery").buildSubscriptionForQuery(e, t, n, r("PolarisAYMLFollowChainingListLoggedOutQuery.graphql"), d, {
                owner_id: c
            })
        }
        a.listen(i), i()
    }
    l.default = e
}), 98)
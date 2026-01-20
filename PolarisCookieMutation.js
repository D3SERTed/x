__d("PolarisCookieMutation", ["CometRelay", "PolarisCookieMutation.graphql"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e !== void 0 ? e : e = n("PolarisCookieMutation.graphql");

    function u(e) {
        var t = e.consent_to_everything,
            n = e.first_party_tracking_opt_in,
            r = e.ig_did,
            a = e.onCompleted,
            i = e.onError,
            l = e.opted_in_categories,
            u = e.opted_in_controls,
            c = e.relayEnvironment,
            d = e.third_party_tracking_opt_in;
        return o("CometRelay").commitMutation(c, {
            mutation: s,
            onCompleted: function(t) {
                a(t)
            },
            onError: function(t) {
                i(t)
            },
            variables: {
                consent_to_everything: t,
                first_party_tracking_opt_in: n,
                ig_did: r,
                opted_in_categories: l,
                opted_in_controls: u,
                third_party_tracking_opt_in: d
            }
        })
    }
    l.makeMutation = u
}), 98)
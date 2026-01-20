__d("PolarisDirectGQLAPI", ["CometRelay", "CurrentUser", "PolarisDirectGQLAPICDNRestorationQuery.graphql", "PolarisDirectGQLAPIEBUploadMessagesMutation.graphql", "PolarisRelayEnvironment", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;

    function c(t, r) {
        return new(u || (u = n("Promise")))(function(a, i) {
            var l = function(t) {
                    i(t)
                },
                s = o("CurrentUser").getAppID(),
                u;
            s != null && (u = Number(s)), o("CometRelay").commitMutation(t, {
                mutation: e !== void 0 ? e : e = n("PolarisDirectGQLAPIEBUploadMessagesMutation.graphql"),
                onCompleted: a,
                onError: l,
                variables: {
                    input: {
                        app_id: u,
                        payload: {
                            msg_payloads: r
                        }
                    }
                }
            })
        })
    }

    function d(e) {
        return o("CometRelay").fetchQuery(r("PolarisRelayEnvironment"), s !== void 0 ? s : s = n("PolarisDirectGQLAPICDNRestorationQuery.graphql"), {
            payload: e
        }).toPromise().then(function(e) {
            var t, n;
            return (t = e == null || (n = e.xig_fetch_ig_direct_restore_cdn_url) == null ? void 0 : n.restoration_cdn_url) != null ? t : ""
        })
    }
    l.ebUploadMessages = c, l.fetchCDNUrlWithRestoration = d
}), 98)
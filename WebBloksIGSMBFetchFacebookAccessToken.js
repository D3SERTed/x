__d("WebBloksIGSMBFetchFacebookAccessToken", ["InstagramODS", "PolarisFBConnectHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        r("InstagramODS").incr("web.boost.bloks.fetchFacebookAccessToken");
        var n = function(o) {
            var n;
            r("InstagramODS").incr("web.boost.bloks.processLoginResult");
            var a = (n = o.authResponse) == null ? void 0 : n.accessToken;
            a != null && (r("InstagramODS").incr("web.boost.bloks.accessTokenNotNull"), t(e, a))
        };
        o("PolarisFBConnectHelpers").connectToFacebook(!1).then(n).catch(function() {
            o("PolarisFBConnectHelpers").loginToFacebook().then(n).catch(function() {
                r("InstagramODS").incr("web.boost.bloks.failedToLogin")
            })
        })
    }
    l.default = e
}), 98)
__d("PolarisThirdPartyAuthHelpers", ["InstagramQueryParamsHelper", "PolarisFBConnectHelpers", "PolarisRoutes"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r) {
        if (n || r) {
            t();
            return
        }
        var a = o("PolarisRoutes").FXCAL_DISCLOSURE_PATH,
            i = e != null ? o("InstagramQueryParamsHelper").appendQueryParams(a, {
                next: e
            }) : a;
        o("PolarisFBConnectHelpers").redirectToFBOAuth(i, "loginPage")
    }
    l.handleLoginOrFacebookAuth = e
}), 98)
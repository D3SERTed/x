__d("PolarisCallNavigator", ["PolarisAPIHelpers", "PolarisCallGatingHelpers", "PolarisNavigationUtils", "XPolarisCallControllerRouteBuilder"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "https://call.instagram.com";

    function s(t, n, a) {
        a === void 0 && (a = null);
        var i = a === "" ? null : a,
            l;
        o("PolarisCallGatingHelpers").isCallsPathMigrationEnabled() ? i != null ? l = r("XPolarisCallControllerRouteBuilder").buildURL({
            has_video: n,
            ig_thread_id: t,
            server_info_data: i
        }) : l = r("XPolarisCallControllerRouteBuilder").buildURL({
            has_video: n,
            ig_thread_id: t
        }) : l = o("PolarisAPIHelpers").appendQueryParameters(e, {
            has_video: n,
            ig_thread_id: t,
            server_info_data: i
        }), o("PolarisNavigationUtils").openURLWithFullPageReload(l, {
            openInNewTab: !0
        })
    }
    l.launchCall = s
}), 98)
__d("PolarisBugReportSelectors", ["polarisNavigationSelectors", "reselect"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = o("reselect").createSelector(function(e) {
        return e.fb.authResponse
    }, function(e) {
        return e.navigation.route
    }, o("polarisNavigationSelectors").selectRouteType, function(e, t, n) {
        return {
            Route: t,
            "Route Type": n,
            fb_user_id: e ? e.userID : "0"
        }
    });
    l.bugReportAdditionalDataSelector = e
}), 98)
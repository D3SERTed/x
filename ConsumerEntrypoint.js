__d("ConsumerEntrypoint", ["ExecutionEnvironment", "JSScheduler", "PolarisBackgroundFeedDataFetchDeferred", "PolarisConfig", "PolarisFBConnectActions", "PolarisFXSSOActions", "PolarisIsLoggedIn", "PolarisNavigationActions", "PolarisPathBlockLists", "PolarisQueryParams", "PolarisRoutes", "PolarisScrollPositionHistory", "PolarisUA", "PolarisUserActionLoadViewerData", "browserHistory_DO_NOT_USE"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(t, n) {
        var a = t.pathname;
        if (a = a.replace(/(\/)?$/, function(e, t) {
                return t ? e : "/"
            }), (s || (s = r("ExecutionEnvironment"))).canUseDOM && o("PolarisIsLoggedIn").isLoggedIn() && !o("PolarisUA").isIGWebview() && t.pathname !== o("PolarisRoutes").FEED_PATH && !o("PolarisPathBlockLists").isPathWithoutGlobalFetches(t)) {
            var i = function() {
                o("PolarisBackgroundFeedDataFetchDeferred").runBackgroundFeedDataFetch(n)
            };
            (e || (e = o("JSScheduler"))).scheduleSpeculativeCallback(i)
        }
        var l = o("PolarisConfig").getViewerData_DO_NOT_USE();
        if (l && n.dispatch(o("PolarisUserActionLoadViewerData").loadViewerData(l)), n.dispatch(o("PolarisNavigationActions").setInitialNavSelection(a, l && l.username, n.getState().navigation.navSelection)), (s || (s = r("ExecutionEnvironment"))).canUseDOM) {
            o("PolarisScrollPositionHistory").disableNativeScrollRestoration();
            var u = o("PolarisQueryParams").parseQueryParams();
            n.dispatch(o("PolarisNavigationActions").setInitialQueryParameters(u)), (e || (e = o("JSScheduler"))).scheduleSpeculativeCallback(function() {
                if (!o("PolarisPathBlockLists").isPathWithoutGlobalFetches(t)) {
                    var e = !l || o("PolarisIsLoggedIn").isLoggedIn(),
                        r = o("PolarisQueryParams").getShouldRefreshFBCookie(t.href);
                    n.dispatch(o("PolarisFBConnectActions").initializeFBConnect(e, r))
                }
                o("PolarisIsLoggedIn").isLoggedIn() && !o("PolarisPathBlockLists").isPathWithoutGlobalFetches(t) && n.dispatch(o("PolarisFXSSOActions").getFXConnectedUsers()), a.startsWith(o("PolarisRoutes").IG_PRIVACY_RIGHTS_REQUEST_PATH) && o("PolarisPathBlockLists").isPathWithoutGlobalFetches(t) && !o("PolarisIsLoggedIn").isLoggedIn() && n.dispatch(o("PolarisFBConnectActions").initializeFBConnect(!1))
            })
        } else {
            var c = a + t.search;
            o("browserHistory_DO_NOT_USE").browserHistory.replace(c)
        }
    }
    l.bootstrap = u
}), 98)
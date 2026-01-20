__d("buildIGWWWCometRouterStateProvider", ["CometRouteStore", "CurrentUser", "IGNavChain", "PolarisLogPageView", "PolarisLogger", "PolarisLoggerUtils", "PolarisRelayEnvironmentFactory", "URI", "bootstrapPolarisPreloader", "bootstrapPolarisRelayEnvironment", "bootstrapReduxNavigationState", "browserHistory_DO_NOT_USE", "buildBaseCometRouterStateProvider", "buildCometRouter", "getTopMostRouteInfo", "isStringNullOrEmpty", "react", "requireDeferredForDisplay", "useCometOnBeforeUnloadDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = r("requireDeferredForDisplay")("PolarisHttp500UnexpectedErrorPage.react").__setRef("buildIGWWWCometRouterStateProvider"),
        d = null;

    function m(e) {
        var t = r("IGNavChain").getInstance();
        t && t.resetWithRouterState(e), r("PolarisLogPageView")(e)
    }

    function p() {
        o("PolarisLogger").addLoggerPlugin(y), r("IGNavChain").getInstance() && o("PolarisLogger").addLoggerPlugin(function() {
            var e;
            return {
                nav_chain: (e = r("IGNavChain").getInstance()) == null ? void 0 : e.getNavChainForSend()
            }
        })
    }

    function _(e) {
        p();
        var t = e.getCurrentRouterState(),
            n = t.routeKey;
        m(t), e.listen(function() {
            var t = e.getCurrentRouterState();
            t.routeKey !== n && (n = t.routeKey, m(t))
        })
    }

    function f(t) {
        o("browserHistory_DO_NOT_USE").setCometRouterDispatcher(t.dispatcher), t.listen(function() {
            var n = window.location,
                a = t.getCurrentRouterState();
            if (o("browserHistory_DO_NOT_USE").setCometCurrentRoute(a), o("browserHistory_DO_NOT_USE").browserHistory.location.key !== a.routeKey) {
                var i, l, s = r("getTopMostRouteInfo")(a),
                    u = s.referrer,
                    c;
                if (u != null && (u.navigationType === "navigation" || u.navigationType === "popstate") && ((i = u.originalReferrer) == null ? void 0 : i.navigationType) !== "initial" && ((l = u.originalReferrer) == null ? void 0 : l.navigationType) !== "reload") {
                    var d, m = new(e || (e = r("URI")))(u.url),
                        p = m.getFragment(),
                        _ = (d = m.getOriginalRawQuery()) != null ? d : "";
                    c = {
                        hash: p ? "#" + p : "",
                        pathname: m.getPath(),
                        search: _ !== "" ? "?" + _ : ""
                    }
                }
                o("browserHistory_DO_NOT_USE").browserHistory.location = {
                    hash: n.hash,
                    key: a.routeKey,
                    pathname: n.pathname,
                    search: n.search,
                    state: babelHelpers.extends({}, s.passthroughProps, {
                        previousLocation: c
                    })
                };
                var f = (u == null ? void 0 : u.navigationType) === "navigation" ? "PUSH" : "POP";
                o("browserHistory_DO_NOT_USE").browserHistory.action = f, o("browserHistory_DO_NOT_USE").notifyListeners(o("browserHistory_DO_NOT_USE").browserHistory.location, f)
            }
        })
    }

    function g(e, t, n) {
        var o, a = (o = e.uiComponents) != null ? o : {
                ErrorRoot: c
            },
            i = babelHelpers.extends({}, e, {
                uiComponents: a
            }),
            l = r("buildCometRouter")(i, r("CometRouteStore"));
        d = l, _(l), f(l), r("bootstrapReduxNavigationState")(l, t), r("bootstrapPolarisPreloader")(l, n);
        var s = r("PolarisRelayEnvironmentFactory").getForActorID(r("CurrentUser").getPossiblyNonFacebookUserID());
        return r("bootstrapPolarisRelayEnvironment")(t, s, e.initialRootRoute, l), r("buildBaseCometRouterStateProvider")(l, r("useCometOnBeforeUnloadDialog"), i)
    }
    var h = /^https?:\/\//i;

    function y() {
        var e, t, n = (e = d) == null || (e = e.getCurrentRouterState().main.referrer) == null ? void 0 : e.url;
        r("isStringNullOrEmpty")(n) ? n = document.referrer : n = h.test(n) ? n : window.location.protocol + "//" + window.location.host + n;
        var a = (t = d) == null ? void 0 : t.getCurrentRouterState().main.route.url;
        return o("PolarisLoggerUtils").getReferrerLoggingData(n, a)
    }
    l.buildIGWWWCometRouterStateProvider = g
}), 98)
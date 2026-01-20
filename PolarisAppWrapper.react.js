__d("PolarisAppWrapper.react", ["CometAppMainContentAreaRenderer.react", "CometAppViewStack.react", "CometBackupPlaceholder.react", "CometSSRRenderingStateHooks", "IGDChatTabsStateContextProvider", "IGDSToasterProvider.react", "PolarisActivityFeedStoriesQueryLastCheckedTimestampContext", "PolarisBaseThemeDisplayModeWrapper.react", "PolarisFeedLastHeadLoadContext.react", "PolarisIGTheme.react", "PolarisIGViewpoint.react", "PolarisIsLoggedIn", "PolarisPathBlockLists", "PolarisQueryContext", "PolarisReactRedux.react", "PolarisRouteLoadingBar.react", "PolarisShellChatTabsRoot.react", "PolarisSplashScreenController", "PolarisThreadsBadgeContext.react", "PolarisUA", "PolarisUnsupportedBrowserCheck.react", "PolarisVideoPlayerGlobalComponents.react", "XIGCometPushViewCloseButton.react", "cr:1565", "cr:1797", "cr:1970", "cr:22883", "cr:4878", "cr:5286", "cr:6916", "cr:8", "react", "useGetStableCometRouterDispatcher"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d, m, p, _, f, g = f || (f = o("react")),
        h = f,
        y = h.Fragment,
        C = h.useLayoutEffect,
        b = (e = n("cr:1797")) != null ? e : y,
        v = (s = (u = n("cr:22883")) != null ? u : n("cr:1970")) != null ? s : y,
        S = (c = n("cr:4878")) != null ? c : y,
        R = (d = n("cr:5286")) != null ? d : y,
        L = (m = n("cr:1565")) != null ? m : y,
        E = (p = n("cr:6916")) != null ? p : y,
        k = (_ = n("cr:8")) != null ? _ : g.Fragment;

    function I(e) {
        var t = e.polarisQueryStore,
            n = e.store,
            a = o("CometSSRRenderingStateHooks").useIsServerRenderingOrHydrating();
        C(function() {
            a || o("PolarisSplashScreenController").hideIfControllerNotCalled()
        }, []);
        var i = o("PolarisActivityFeedStoriesQueryLastCheckedTimestampContext").usePolarisActivityFeedStoriesQueryLastCheckedTimestampContext();
        return g.jsx(o("PolarisReactRedux.react").Provider, {
            store: n,
            children: g.jsx(r("PolarisQueryContext").Provider, {
                value: t,
                children: g.jsx(k, {
                    children: g.jsx(o("PolarisIGTheme.react").IGThemeProvider, {
                        children: g.jsx(r("IGDSToasterProvider.react"), {
                            children: g.jsx(r("PolarisBaseThemeDisplayModeWrapper.react"), {
                                children: g.jsx(o("PolarisIGViewpoint.react").IGViewpointProvider, {
                                    children: g.jsx(o("PolarisFeedLastHeadLoadContext.react").PolarisFeedLastHeadLoadContextProvider, {
                                        children: g.jsx(S, {
                                            children: g.jsx(L, {
                                                children: g.jsxs(v, {
                                                    children: [g.jsx(o("useGetStableCometRouterDispatcher").CometRouterDispatcherGetterContextProvider, {
                                                        children: g.jsx(o("PolarisActivityFeedStoriesQueryLastCheckedTimestampContext").PolarisActivityFeedStoriesQueryLastCheckedTimestampContext.Provider, {
                                                            value: i,
                                                            children: g.jsx(r("IGDChatTabsStateContextProvider"), {
                                                                children: g.jsxs(o("PolarisThreadsBadgeContext.react").PolarisThreadsBadgeContextProvider, {
                                                                    children: [g.jsxs(r("PolarisVideoPlayerGlobalComponents.react"), {
                                                                        children: [g.jsx(r("PolarisRouteLoadingBar.react"), {}), g.jsx(r("PolarisUnsupportedBrowserCheck.react"), {}), g.jsx(r("CometAppViewStack.react"), {
                                                                            baseView: g.jsx(r("CometBackupPlaceholder.react"), {
                                                                                fallback: null,
                                                                                children: g.jsx(r("CometAppMainContentAreaRenderer.react"), {
                                                                                    disableNavigationScrollReset: o("PolarisIsLoggedIn").isLoggedIn(),
                                                                                    disableScrollResetForSSRHydration: !o("PolarisIsLoggedIn").isLoggedIn(),
                                                                                    shouldUseDvhMinHeight: o("PolarisUA").isMobile()
                                                                                })
                                                                            }),
                                                                            topNavigationComponent: r("XIGCometPushViewCloseButton.react"),
                                                                            useBodyAsPortalsContainer: !0
                                                                        }), o("PolarisIsLoggedIn").isLoggedIn() && !o("PolarisUA").isMobile() && !o("PolarisPathBlockLists").isPathWithoutChatTab() && g.jsx(r("PolarisShellChatTabsRoot.react"), {})]
                                                                    }), o("PolarisUA").isBarcelonaWebview() ? null : g.jsx(R, {}), g.jsx(E, {})]
                                                                })
                                                            })
                                                        })
                                                    }), g.jsx(b, {})]
                                                })
                                            })
                                        })
                                    })
                                })
                            })
                        })
                    })
                })
            })
        })
    }
    I.displayName = I.name + " [from " + i.id + "]", l.default = I
}), 98)
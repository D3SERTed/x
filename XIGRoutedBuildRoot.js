__d("XIGRoutedBuildRoot", ["ConsumerEntrypoint", "CurrentUser", "PolarisAppWrapper.react", "PolarisCreateReduxStore", "PolarisKeyCommandsSettingsStateProvider.react", "PolarisQueryStore", "PolarisRelayEnvironmentFactory", "PolarisSentryFeedbackDispatcher", "PolarisSplashScreen.react", "PolarisUncaughtErrorFallbackDeferred.react", "WebDriverConfig", "buildCometRootComponent", "buildIGWWWCometRouterStateProvider", "cr:4506", "react", "requireDeferredForDisplay"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("requireDeferredForDisplay")("PolarisHttp500UnexpectedErrorPage.react").__setRef("XIGRoutedBuildRoot"),
        c = null;

    function d(e, t, a, i) {
        var l = o("PolarisCreateReduxStore").createReduxStore(),
            d = new(r("PolarisQueryStore"))(l);
        r("PolarisSentryFeedbackDispatcher").initialize(l);
        var m = o("buildIGWWWCometRouterStateProvider").buildIGWWWCometRouterStateProvider(babelHelpers.extends({}, e, {
            disableTimeSpentLogging: i,
            initialLoadTraceId: t,
            relayEnvironmentFactory: r("PolarisRelayEnvironmentFactory"),
            uiComponents: {
                ErrorRoot: u,
                FallbackRoot: r("PolarisSplashScreen.react")
            }
        }), l, d);
        o("ConsumerEntrypoint").bootstrap(document.location, l);
        var p = e.interactionQPLEvent;
        return o("buildCometRootComponent").buildCometRootComponent(s.jsx(r("PolarisAppWrapper.react"), {
            polarisQueryStore: d,
            store: l
        }), babelHelpers.extends({
            disableTimeSpentLogging: i,
            initialActorID: r("CurrentUser").getPossiblyNonFacebookUserID(),
            initialLoadTraceId: t
        }, p != null ? {
            interactionQPLEvents: {
                dialogTraceQPLEvent: p,
                popoverTraceQPLEvent: p
            }
        } : {}, {
            relayEnvironmentFactory: r("PolarisRelayEnvironmentFactory")
        }), {
            CometRouterStateProvider: m,
            OtherRootComponents: {
                CookieConsentDialog: null,
                KeyCommandNub: n("cr:4506"),
                Redblock: r("WebDriverConfig").isJestE2ETestRun ? null : c,
                UncaughtErrorFallback: r("PolarisUncaughtErrorFallbackDeferred.react")
            },
            UIStateProviders: {
                KeyboardSettingsStateProvider: r("PolarisKeyCommandsSettingsStateProvider.react")
            }
        })
    }
    l.buildRootComponent = d
}), 98)
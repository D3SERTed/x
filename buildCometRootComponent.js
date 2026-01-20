__d("buildCometRootComponent", ["Actor", "CometBackupPlaceholder.react", "CometDOMOnlyBoundary.react", "CometErrorBoundary.react", "CometHeroInteractionWithDiv.react", "CometInteractionTracingQPLConfigContext", "CometPlatformAppWrapper.react", "CurrentUser", "ExecutionEnvironment", "RelayEnvironmentFactoryProvider", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react"));

    function c(t, n, a) {
        var i = a.TopLevelWrapper,
            l = i === void 0 ? u.Fragment : i,
            s = a.CometRouterStateProvider,
            c = a.OtherRootComponents,
            d = c.CookieConsentDialog,
            m = c.DebugOwlDisplay,
            p = c.KeyCommandNub,
            _ = c.MemoryOverlay,
            f = c.Redblock,
            g = c.UncaughtErrorFallback,
            h = a.UIStateProviders,
            y = n.initialActorID,
            C = y === void 0 ? r("CurrentUser").getID() : y,
            b = n.initialLoadTraceId,
            v = n.relayEnvironmentFactory,
            S = n.interactionQPLEvents,
            R = S === void 0 ? o("CometInteractionTracingQPLConfigContext").defaultInteractionQPLEvents : S,
            L = n.disableTimeSpentLogging,
            E = h != null ? h : {},
            k = E.ChameleonThemeProvider,
            I = E.CometThemeInfraThemeProvider,
            T = E.DarkModeStateProvider,
            D = E.DensityModeStateProvider,
            x = E.KeyboardSettingsStateProvider,
            $ = D != null ? D : u.Fragment,
            P = T != null ? T : u.Fragment,
            N = s != null ? s : u.Fragment,
            M = k != null ? k : u.Fragment,
            w = I != null ? I : u.Fragment;
        return function() {
            return u.jsx(l, {
                children: u.jsx(o("CometInteractionTracingQPLConfigContext").CometInteractionTracingQPLConfigContextProvider, {
                    dialogTraceQPLEvent: R.dialogTraceQPLEvent,
                    popoverTraceQPLEvent: R.popoverTraceQPLEvent,
                    children: u.jsx(r("CometPlatformAppWrapper.react"), {
                        KeyboardSettingsStateProvider: x,
                        UncaughtErrorFallback: g,
                        disableTimeSpentLogging: L,
                        children: u.jsx(o("RelayEnvironmentFactoryProvider").RelayEnvironmentFactoryProvider, {
                            factory: v,
                            children: u.jsx(N, {
                                children: u.jsx(P, {
                                    children: u.jsx(M, {
                                        children: u.jsx(w, {
                                            children: u.jsxs($, {
                                                children: [u.jsx(r("CometBackupPlaceholder.react"), {
                                                    fallback: null,
                                                    children: u.jsxs(o("Actor").ActorProvider, {
                                                        initialActorID: C,
                                                        readonly: !0,
                                                        children: [u.jsxs(r("CometHeroInteractionWithDiv.react"), {
                                                            interactionDesc: "initial load",
                                                            interactionUUID: b,
                                                            children: [t, d ? u.jsx(r("CometErrorBoundary.react"), {
                                                                children: u.jsx(d, {})
                                                            }) : null]
                                                        }), p ? u.jsx(r("CometErrorBoundary.react"), {
                                                            children: u.jsx(p, {})
                                                        }) : null]
                                                    })
                                                }), u.jsxs(r("CometDOMOnlyBoundary.react"), {
                                                    children: [f && (e || (e = r("ExecutionEnvironment"))).canUseDOM ? u.jsx(r("CometErrorBoundary.react"), {
                                                        children: u.jsx(f, {})
                                                    }) : null, m ? u.jsx(r("CometErrorBoundary.react"), {
                                                        children: u.jsx(m, {})
                                                    }) : null, _ ? u.jsx(r("CometErrorBoundary.react"), {
                                                        children: u.jsx(_, {})
                                                    }) : null]
                                                })]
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
    }
    l.buildCometRootComponent = c
}), 98)
__d("CometPlatformAppWrapper.react", ["CometAccessibilityAlertProvider.react", "CometErrorBoundary.react", "CometErrorProjectContext", "CometPlaceholder.react", "CometSSRMultipassBoundary.react", "CometSetKeyCommandWrapperDialogs.react", "CometTimeSpentEventListener.react", "CometTransientDialogProvider.react", "FBLogger", "TopLevelKeyCommandListener.react", "hero-tracing-placeholder", "interaction-tracing", "react", "shouldUseNonReactTSListeners"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useCallback;

    function c(e) {
        var t, n = (t = o("hero-tracing-placeholder").HeroPlaceholderUtils.createThenableDescription(e)) != null ? t : "",
            a = r("interaction-tracing").NavigationTracing.getCurrentNavigationTraceAPI();
        a != null && a.addMetadata("outer_root_boundary_suspense", n), r("FBLogger")("comet_infra").mustfix('Top level suspense boundary triggered, a component suspended outside of a CometPlaceholder, description: "%s"', n)
    }

    function d(e) {
        var t = e.KeyboardSettingsStateProvider,
            n = e.UncaughtErrorFallback,
            o = e.children,
            a = e.disableTimeSpentLogging,
            l = a === void 0 ? !1 : a,
            d = t != null ? t : s.Fragment,
            m = u(function() {
                return n == null ? null : s.jsx(r("CometPlaceholder.react"), {
                    fallback: null,
                    name: i.id,
                    children: s.jsx(n, {})
                })
            }, [n]);
        return s.jsx(r("CometErrorProjectContext").Provider, {
            value: "comet_root",
            children: s.jsx(s.Suspense, {
                fallback: null,
                suspenseCallback: c,
                children: s.jsx(r("CometErrorBoundary.react"), {
                    context: {
                        project: "comet_platform_root_boundary"
                    },
                    fallback: m,
                    type: "fatal",
                    children: s.jsxs(r("CometSSRMultipassBoundary.react"), {
                        children: [s.jsx(d, {
                            children: s.jsx(r("TopLevelKeyCommandListener.react"), {
                                children: s.jsxs(r("CometTransientDialogProvider.react"), {
                                    children: [s.jsx(r("CometAccessibilityAlertProvider.react"), {
                                        children: o
                                    }), s.jsx(r("CometSetKeyCommandWrapperDialogs.react"), {})]
                                })
                            })
                        }), l !== !0 && r("shouldUseNonReactTSListeners") !== !0 && s.jsx(r("CometTimeSpentEventListener.react"), {})]
                    })
                })
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)
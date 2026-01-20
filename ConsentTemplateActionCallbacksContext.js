__d("ConsentTemplateActionCallbacksContext", ["CometRelay", "ConsentTemplateActionUtils", "ConsentTemplateGeneralizedConsentLoggingContext", "ConsentTemplateSurfaceContext", "nullthrows", "react", "useConsentTemplateFlowConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.createContext,
        d = u.useContext,
        m = u.useMemo,
        p = c(null);

    function _() {
        var e = d(p);
        return r("nullthrows")(e, "Prompt action callbacks have not been set via context")
    }

    function f(e) {
        var t = e.children,
            n = e.currentConsentPrompt,
            a = e.onCloseDialog,
            i = e.popConsentPrompt,
            l = e.pushConsentPrompt,
            u = o("CometRelay").useRelayEnvironment(),
            c = o("ConsentTemplateSurfaceContext").useConsentTemplateSurface(),
            d = r("useConsentTemplateFlowConfig")(),
            _ = o("ConsentTemplateGeneralizedConsentLoggingContext").useConsentTemplateGeneralizedConsentLoggingCallback(n),
            f = m(function() {
                return {
                    onApproved: function(t) {
                        _("step_approved"), d.recordConsentOutcome("APPROVED", u), t != null ? l(t) : o("ConsentTemplateActionUtils").handleEndOfConsentFlow(c, _, a)
                    },
                    onBacked: function() {
                        _("step_backed");
                        var e = i();
                        e == null && o("ConsentTemplateActionUtils").handleEndOfConsentFlow(c, _, a)
                    },
                    onContinued: function(t) {
                        _("step_continued"), l(t)
                    },
                    onDenied: function(t) {
                        _("step_denied"), d.recordConsentOutcome("DENIED", u), t != null ? l(t) : o("ConsentTemplateActionUtils").handleEndOfConsentFlow(c, _, a)
                    },
                    onDismissed: function() {
                        _("step_dismissed"), o("ConsentTemplateActionUtils").handleEndOfConsentFlow(c, _, a)
                    },
                    onFlowLaunched: function() {
                        _("flow_launched")
                    }
                }
            }, [l, i, c, d, u, _, a]);
        return s.jsx(p.Provider, {
            value: f,
            children: t
        })
    }
    f.displayName = f.name + " [from " + i.id + "]", l.ConsentTemplateActionCallbacksContext = p, l.useConsentTemplateActionCallbacks = _, l.ConsentTemplateActionCallbacksProvider = f
}), 98)
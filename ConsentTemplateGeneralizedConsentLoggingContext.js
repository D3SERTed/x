__d("ConsentTemplateGeneralizedConsentLoggingContext", ["ConsentGCLLogger", "ConsentTemplateConsentExperienceIDContext", "ConsentTemplateFlowContext", "ConsentTemplateSurfaceContext", "nullthrows", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext,
        m = u.useMemo,
        p = s.createContext(null);

    function _(e) {
        var t = e.children,
            n = e.gclExperienceID,
            r = e.gclSource,
            o = e.gclTarget,
            a = m(function() {
                return {
                    gclExperienceID: n,
                    gclSource: r,
                    gclTarget: o
                }
            }, [n, r, o]);
        return s.jsx(p.Provider, {
            value: a,
            children: t
        })
    }
    _.displayName = _.name + " [from " + i.id + "]";

    function f(e) {
        var t = r("nullthrows")(d(p), "GCL params have not been set via context"),
            n = t.gclExperienceID,
            a = t.gclSource,
            i = t.gclTarget,
            l = o("ConsentTemplateFlowContext").useConsentTemplateFlow(),
            s = o("ConsentTemplateSurfaceContext").useConsentTemplateSurface(),
            u = o("ConsentTemplateConsentExperienceIDContext").useConsentTemplateConsentExperienceID();
        return c(function(t) {
            var r = {
                consent_experience_id: u,
                flow: l,
                surface: s
            };
            o("ConsentGCLLogger").logGCLEvent(t, r, e, a, n, i)
        }, [e, n, a, i, l, s, u])
    }
    l.ConsentTemplateGeneralizedConsentLoggingContextProvider = _, l.useConsentTemplateGeneralizedConsentLoggingCallback = f
}), 98)
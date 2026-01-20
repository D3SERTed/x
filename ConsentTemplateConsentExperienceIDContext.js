__d("ConsentTemplateConsentExperienceIDContext", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo,
        m = s.createContext("");

    function p(e) {
        var t = e.children,
            n = e.consentExperienceID,
            r = d(function() {
                return n
            }, [n]);
        return s.jsx(m.Provider, {
            value: r,
            children: t
        })
    }
    p.displayName = p.name + " [from " + i.id + "]";

    function _() {
        var e = c(m);
        return e
    }
    l.ConsentTemplateConsentExperienceIDContextProvider = p, l.useConsentTemplateConsentExperienceID = _
}), 98)
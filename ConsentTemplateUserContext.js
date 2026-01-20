__d("ConsentTemplateUserContext", ["CometRelay", "ConsentTemplateUserContext_user_data.graphql", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useContext,
        d = u.createContext(null);

    function m(t) {
        var r = t.children,
            a = t.launchConsentTemplateFlowData$key,
            i = o("CometRelay").useFragment(e !== void 0 ? e : e = n("ConsentTemplateUserContext_user_data.graphql"), a).user_data;
        return u.jsx(d.Provider, {
            value: i,
            children: r
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p() {
        var e = c(d);
        return e == null ? void 0 : e.short_name
    }
    l.ConsentTemplateUserContextProvider = m, l.useConsentTemplateUserShortName = p
}), 98)
__d("KirbyClientLogger", ["CometRouteURL", "WebSession", "cr:7707", "react", "useGetCometRouteTracePolicy", "useRouteReferrer"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext;

    function m(e) {
        var t = e.event,
            r = e.extraData,
            a = e.personaId,
            i = e.priority,
            l = i === void 0 ? "normal" : i,
            s = e.sessionId,
            u = e.tracePolicy,
            c = s != null ? s : o("WebSession").getId(),
            d = r != null ? Object.fromEntries(Object.entries(r).filter(function(e) {
                var t = e[0],
                    n = e[1];
                return n.trim() !== ""
            })) : null,
            m = l === "immediate" ? n("cr:7707").logImmediately : n("cr:7707").log;
        m(function() {
            return {
                canonical_nav_chain: "",
                event: t,
                extra_data: d,
                persona_id: a,
                session_id: c,
                trace_policy: u
            }
        })
    }
    var p = s.createContext();

    function _() {
        var e, t, n, a, i, l, s = r("useGetCometRouteTracePolicy")(),
            u = r("useRouteReferrer")(),
            _ = o("CometRouteURL").getWindowURLParams(),
            f = String((e = _ == null ? void 0 : _.entry_point) != null ? e : ""),
            g = String((t = _ == null ? void 0 : _.render_location) != null ? t : ""),
            h = String((n = _ == null ? void 0 : _.utm_source) != null ? n : ""),
            y = String((a = _ == null ? void 0 : _.utm_campaign) != null ? a : ""),
            C = String((i = _ == null ? void 0 : _.utm_content) != null ? i : ""),
            b = String((l = _ == null ? void 0 : _.utm_medium) != null ? l : ""),
            v = d(p);
        return c(function(e) {
            var t, n, r = e.event,
                o = e.extraData,
                a = e.personaId,
                i = e.priority,
                l = e.sessionId,
                c = e.tracePolicy;
            return m({
                event: r,
                extraData: babelHelpers.extends({}, o, {
                    entrypoint: (t = u == null ? void 0 : u.tracePolicy) != null ? t : f,
                    entrypointUrl: (n = u == null ? void 0 : u.url) != null ? n : "",
                    renderLocation: g,
                    utm_campaign: y,
                    utm_content: C,
                    utm_medium: b,
                    utm_source: h
                }),
                personaId: a != null ? a : v,
                priority: i,
                sessionId: l,
                tracePolicy: c != null ? c : s()
            })
        }, [u == null ? void 0 : u.tracePolicy, u == null ? void 0 : u.url, f, g, y, C, b, h, v, s])
    }

    function f(e) {
        var t, n;
        return {
            description: e.description,
            imagePrompt: (t = e.profileImage.imagePrompt) != null ? t : "",
            name: e.name,
            personaID: e.persona_id.id,
            personaVersionID: e.persona_id.version_id,
            profileImageID: e.profileImage.imageId,
            tagline: e.tagline,
            templateOptionID: (n = e.templateOptionID) != null ? n : ""
        }
    }
    l.UGCPersonaIDContext = p, l.useLogger = _, l.getNonNullPersonaState = f
}), 98)
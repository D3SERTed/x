__d("useApplyEndpointModifiersToHref", ["BaseLinkEndpointModifierContext", "FBLogger", "isCometRouterUrl", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useContext;

    function d(e, t, n) {
        return t == null ? null : e.reduce(function(e, t) {
            var o = t(e);
            return n && !r("isCometRouterUrl")(o) ? (r("FBLogger")("comet_infra").mustfix("Endpoint modifier returned a non-router URL, ignoring."), e) : o
        }, t)
    }

    function m(e) {
        e === void 0 && (e = !0);
        var t = c(r("BaseLinkEndpointModifierContext"));
        return u(function(n) {
            return d(t, n, e)
        }, [t, e])
    }
    l.default = m
}), 98)
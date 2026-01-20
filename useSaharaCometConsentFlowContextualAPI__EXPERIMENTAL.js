__d("useSaharaCometConsentFlowContextualAPI__EXPERIMENTAL", ["SaharaCometConsentExtractExperienceFromExtraParams", "SaharaCometConsentFlowContextual.entrypoint", "cr:567", "react", "useBaseDynamicEntryPointDialog", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = r("react")),
        c = (e || (e = o("react"))).useCallback;

    function d(e) {
        e === void 0 && (e = "facebook_comet");
        var t = r("useBaseDynamicEntryPointDialog")(r("SaharaCometConsentFlowContextual.entrypoint"), void 0, n("cr:567") != null ? n("cr:567") : function() {
                return u.jsx("div", {})
            }),
            a = c(function(n) {
                var a, i = n.callbacks,
                    l = n.device_id,
                    s = n.flow,
                    u = n.onError,
                    c = n.params,
                    d = n.source,
                    m = o("SaharaCometConsentExtractExperienceFromExtraParams").maybeExtractConsentExperienceFromExtraParams(c),
                    p = (a = m == null ? void 0 : m.id) != null ? a : r("uuidv4")(),
                    _ = {
                        device_id: l,
                        experience_id: p,
                        extra_params_json: JSON.stringify(c),
                        flow: s,
                        source: d,
                        surface: e
                    };
                t({
                    routeParams: _,
                    routeProps: {}
                }, {
                    flow: s,
                    onClose: function() {},
                    onError: u,
                    source: d,
                    userlandConsentExperienceCallbacks: i
                })
            }, [t, e]);
        return a
    }
    l.default = d
}), 98)
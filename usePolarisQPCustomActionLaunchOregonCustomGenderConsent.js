__d("usePolarisQPCustomActionLaunchOregonCustomGenderConsent", ["ConsentFlowName", "FBLogger", "emptyFunction", "getJSEnumSafe", "react-compiler-runtime", "useSaharaCometConsentFlowContextualAPI__EXPERIMENTAL"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("react-compiler-runtime").c(2),
            t = r("useSaharaCometConsentFlowContextualAPI__EXPERIMENTAL")("instagram_web"),
            n;
        return e[0] !== t ? (n = function(n) {
            var e = u(n),
                o = s(e == null ? void 0 : e.flow);
            if (o == null) {
                r("FBLogger")("consent_ui_infra").mustfix("cannot parse consent flow name: %s from custom action url for custom gender consent sent by QP config");
                return
            }
            var a = e == null ? void 0 : e.source;
            if (a == null) {
                r("FBLogger")("consent_ui_infra").mustfix("cannot parse consent flow source: %s from custom action url for custom gender consent sent by QP config", a);
                return
            }
            t({
                flow: o,
                onError: r("emptyFunction"),
                source: a
            })
        }, e[0] = t, e[1] = n) : n = e[1], n
    }

    function s(e) {
        var t = Object.keys(r("ConsentFlowName")).find(function(t) {
            return r("ConsentFlowName")[t] === e
        });
        return t == null ? null : r("getJSEnumSafe")(r("ConsentFlowName"), t)
    }

    function u(e) {
        var t = {};
        for (var n of Object.entries(e)) {
            var r = n[0],
                o = n[1];
            t[r] = typeof o == "string" ? o : String(o)
        }
        return t
    }
    l.default = e
}), 98)
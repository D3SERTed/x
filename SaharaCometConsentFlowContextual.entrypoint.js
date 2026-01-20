__d("SaharaCometConsentFlowContextual.entrypoint", ["ConsentFlowName", "ConsentSurface", "FBLogger", "JSResourceForInteraction", "SaharaCometConsentClientSupportedFeatures.entrypointutils", "SaharaCometConsentFlowContextualRootQuery$Parameters", "WebPixelRatio", "getGraphQLEnumSafe"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            var e, n = r("getGraphQLEnumSafe")(r("ConsentFlowName"), t.routeParams.flow);
            if (n == null) {
                var a;
                throw r("FBLogger")("consent_ui_infra").mustfixThrow("Could not find associated GraphQL enum for flowName: " + ((a = t.routeParams.flow) != null ? a : "null"), "consent_ui_infra")
            }
            var i = r("getGraphQLEnumSafe")(r("ConsentSurface"), t.routeParams.surface);
            if (i == null) {
                var l;
                throw r("FBLogger")("consent_ui_infra").mustfixThrow("Could not find associated GraphQL enum for surface: " + ((l = t.routeParams.surface) != null ? l : "null"), "consent_ui_infra")
            }
            return {
                queries: {
                    saharaCometConsentContextualRootQueryRef: {
                        parameters: r("SaharaCometConsentFlowContextualRootQuery$Parameters"),
                        variables: {
                            client_supported_features: r("SaharaCometConsentClientSupportedFeatures.entrypointutils"),
                            device_id: t.routeParams.device_id,
                            experience_id: t.routeParams.experience_id,
                            extra_params_json: (e = t.routeParams.extra_params_json) != null ? e : "{}",
                            flow_name: n,
                            runtime: "SAHARA",
                            scale: o("WebPixelRatio").get(),
                            source: t.routeParams.source,
                            surface: i
                        }
                    }
                }
            }
        },
        root: r("JSResourceForInteraction")("SaharaCometConsentFlowContextualRoot.react").__setRef("SaharaCometConsentFlowContextual.entrypoint")
    };
    l.default = e
}), 98)
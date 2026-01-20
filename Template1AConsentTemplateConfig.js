__d("Template1AConsentTemplateConfig", ["$InternalEnum", "ConsentTemplateFlow.type", "FBLogger", "Template1AConsentPromptScreenFB.react", "Template1AConsentPromptScreenIG.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = n("$InternalEnum")({
            TEMPLATE_1A: "template_1a"
        }),
        c = {
            flow: o("ConsentTemplateFlow.type").ConsentTemplateFlow.TEMPLATE_1A,
            getConsentTemplatePromptScreen: function(t, n) {
                var e = u.cast(t);
                if (e == null) throw r("FBLogger")("consent_core").mustfixThrow("No matching consent template screen found for the given prompt %s", t);
                switch (e) {
                    case u.TEMPLATE_1A:
                        switch (n) {
                            case "facebook_comet":
                                return s.jsx(r("Template1AConsentPromptScreenFB.react"), {});
                            case "instagram_web":
                                return s.jsx(r("Template1AConsentPromptScreenIG.react"), {})
                        }
                        break
                }
                throw r("FBLogger")("consent_core").mustfixThrow("The consent prompt %s does not currently support the surface %s", t, n)
            },
            recordConsentOutcome: function(t, n) {}
        };
    l.ConsentTemplatePrompts = u, l.Template1AConsentTemplateConfig = c
}), 98)
__d("Template1BConsentTemplateConfig", ["$InternalEnum", "ConsentTemplateFlow.type", "FBLogger", "Template1BConsentPromptScreenFB.react", "Template1BConsentPromptScreenIG.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = n("$InternalEnum")({
            TEMPLATE_1B: "template_1b"
        }),
        c = {
            flow: o("ConsentTemplateFlow.type").ConsentTemplateFlow.TEMPLATE_1B,
            getConsentTemplatePromptScreen: function(t, n) {
                var e = u.cast(t);
                if (e == null) throw r("FBLogger")("consent_core").mustfixThrow("No matching consent template screen found for the given prompt %s", t);
                switch (e) {
                    case u.TEMPLATE_1B:
                        switch (n) {
                            case "facebook_comet":
                                return s.jsx(r("Template1BConsentPromptScreenFB.react"), {});
                            case "instagram_web":
                                return s.jsx(r("Template1BConsentPromptScreenIG.react"), {})
                        }
                        break
                }
                throw r("FBLogger")("consent_core").mustfixThrow("The consent prompt %s does not currently support the surface %s", t, n)
            },
            recordConsentOutcome: function(t, n) {}
        };
    l.ConsentTemplatePrompts = u, l.Template1BConsentTemplateConfig = c
}), 98)
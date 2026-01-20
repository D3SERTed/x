__d("ExampleConsentTemplateConfig", ["$InternalEnum", "ConsentTemplateFlow.type", "ExamplePromptScreenFB.react", "ExamplePromptScreenIG.react", "ExamplePromptScreenMN.react", "ExamplePromptScreenMeta.react", "ExamplePromptScreenTH.react", "FBLogger", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = n("$InternalEnum")({
            EXAMPLE: "example"
        }),
        c = {
            flow: o("ConsentTemplateFlow.type").ConsentTemplateFlow.EXAMPLE,
            getConsentTemplatePromptScreen: function(t, n) {
                var e = u.cast(t);
                if (e == null) throw r("FBLogger")("consent_core").mustfixThrow("No matching consent template screen found for the given prompt %s", t);
                switch (e) {
                    case u.EXAMPLE:
                        switch (n) {
                            case "facebook_comet":
                                return s.jsx(r("ExamplePromptScreenFB.react"), {});
                            case "instagram_web":
                                return s.jsx(r("ExamplePromptScreenIG.react"), {});
                            case "meta_comet":
                                return s.jsx(r("ExamplePromptScreenMeta.react"), {});
                            case "messenger_dot_com":
                                return s.jsx(r("ExamplePromptScreenMN.react"), {});
                            case "barcelona_web":
                                return s.jsx(r("ExamplePromptScreenTH.react"), {})
                        }
                        break
                }
                throw r("FBLogger")("consent_core").mustfixThrow("The consent prompt %s does not currently support the surface %s", t, n)
            },
            recordConsentOutcome: function(t, n) {}
        };
    l.ConsentTemplatePrompts = u, l.ExampleConsentTemplateConfig = c
}), 98)
__d("UOOMConsentTemplateConfig", ["$InternalEnum", "CometRelay", "ConsentTemplateFlow.type", "FBLogger", "UOOMConsentPromptScreen.react", "UOOMConsentTemplateConfigRecordOutcomeMutation.graphql", "UOOMFacebookIntroScreen.react", "UOOMInstagramIntroScreen.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = n("$InternalEnum")({
            UOOM_CONSENT: "uoom",
            UOOM_CONSENT_PROMPT: "uoom_consent_prompt"
        }),
        d = {
            flow: o("ConsentTemplateFlow.type").ConsentTemplateFlow.UOOM,
            getConsentTemplatePromptScreen: function(t, n) {
                var e = c.cast(t);
                if (e == null) throw r("FBLogger")("ads_data_controls_and_platform").mustfixThrow("No matching consent template screen found for the given prompt %s", t);
                switch (e) {
                    case c.UOOM_CONSENT:
                        return n === "instagram_web" ? u.jsx(r("UOOMInstagramIntroScreen.react"), {}) : u.jsx(r("UOOMFacebookIntroScreen.react"), {});
                    case c.UOOM_CONSENT_PROMPT:
                        return u.jsx(r("UOOMConsentPromptScreen.react"), {})
                }
                throw r("FBLogger")("ads_data_controls_and_platform").mustfixThrow("The consent prompt %s does not currently support the surface %s", t, n)
            },
            recordConsentOutcome: function(r, o) {
                var t = n("CometRelay"),
                    a = t.commitMutation,
                    i = t.graphql,
                    l = e !== void 0 ? e : e = n("UOOMConsentTemplateConfigRecordOutcomeMutation.graphql");
                a(o, {
                    mutation: l,
                    variables: {
                        outcome: r
                    }
                })
            }
        };
    l.ConsentTemplatePrompts = c, l.UOOMConsentTemplateConfig = d
}), 98)
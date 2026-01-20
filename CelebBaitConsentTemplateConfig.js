__d("CelebBaitConsentTemplateConfig", ["$InternalEnum", "CelebBaitConsentTemplateConfigMutation.graphql", "CelebBaitExplicitConsentPromptScreen.react", "CelebBaitExplicitNoticePromptScreenFB.react", "CelebBaitExplicitNoticePromptScreenIG.react", "CometRelay", "ConsentTemplateFlow.type", "FBLogger", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = n("$InternalEnum")({
            CELEB_BAIT_EXPLICIT_CONSENT: "celeb_bait_explicit_consent",
            CELEB_BAIT: "celeb_bait"
        }),
        d = {
            flow: o("ConsentTemplateFlow.type").ConsentTemplateFlow.CELEB_BAIT,
            getConsentTemplatePromptScreen: function(t, n) {
                var e = c.cast(t);
                if (e == null) throw r("FBLogger")("consent_core").mustfixThrow("No matching consent template screen found for the given prompt %s", t);
                switch (e) {
                    case c.CELEB_BAIT_EXPLICIT_CONSENT:
                        return u.jsx(r("CelebBaitExplicitConsentPromptScreen.react"), {});
                    case c.CELEB_BAIT:
                        switch (n) {
                            case "facebook_comet":
                            case "facebook_weblite":
                                return u.jsx(r("CelebBaitExplicitNoticePromptScreenFB.react"), {});
                            case "instagram_web":
                                return u.jsx(r("CelebBaitExplicitNoticePromptScreenIG.react"), {})
                        }
                        break
                }
                throw r("FBLogger")("consent_core").mustfixThrow("The consent prompt %s does not currently support the surface %s", t, n)
            },
            recordConsentOutcome: function(r, a) {
                var t = e !== void 0 ? e : e = n("CelebBaitConsentTemplateConfigMutation.graphql");
                o("CometRelay").commitMutation(a, {
                    mutation: t,
                    variables: {
                        outcome: r
                    }
                })
            }
        };
    l.ConsentTemplatePrompts = c, l.CelebBaitConsentTemplateConfig = d
}), 98)
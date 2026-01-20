__d("ConsentTemplatePromptScreen.react", ["ConsentTemplateGeneralizedConsentLoggingContext", "useConsentTemplateFlowConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.currentConsentPrompt,
            n = e.surface,
            a = o("ConsentTemplateGeneralizedConsentLoggingContext").useConsentTemplateGeneralizedConsentLoggingCallback(t),
            i = r("useConsentTemplateFlowConfig")(),
            l = i.getConsentTemplatePromptScreen(t, n);
        return a("step_presented"), l
    }
    l.default = e
}), 98)
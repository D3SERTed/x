__d("ConsentTemplateFlows", ["CelebBaitConsentTemplateConfig", "ConsentTemplateFlow.type", "ExampleConsentTemplateConfig", "FBLogger", "Template1AConsentTemplateConfig", "Template1AXMDSConsentTemplateConfig", "Template1BConsentTemplateConfig", "Template1BXMDSConsentTemplateConfig", "UOOMConsentTemplateConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = o("ConsentTemplateFlow.type").ConsentTemplateFlow.cast(e);
        if (t == null) throw r("FBLogger")("consent_core").mustfixThrow("The flow %s is not supported by Consent Templates", e);
        switch (t) {
            case o("ConsentTemplateFlow.type").ConsentTemplateFlow.CELEB_BAIT:
                return o("CelebBaitConsentTemplateConfig").CelebBaitConsentTemplateConfig;
            case o("ConsentTemplateFlow.type").ConsentTemplateFlow.EXAMPLE:
                return o("ExampleConsentTemplateConfig").ExampleConsentTemplateConfig;
            case o("ConsentTemplateFlow.type").ConsentTemplateFlow.TEMPLATE_1A:
                return o("Template1AConsentTemplateConfig").Template1AConsentTemplateConfig;
            case o("ConsentTemplateFlow.type").ConsentTemplateFlow.TEMPLATE_1B:
                return o("Template1BConsentTemplateConfig").Template1BConsentTemplateConfig;
            case o("ConsentTemplateFlow.type").ConsentTemplateFlow.TEMPLATE_1A_XMDS:
                return o("Template1AXMDSConsentTemplateConfig").Template1AXMDSConsentTemplateConfig;
            case o("ConsentTemplateFlow.type").ConsentTemplateFlow.TEMPLATE_1B_XMDS:
                return o("Template1BXMDSConsentTemplateConfig").Template1BXMDSConsentTemplateConfig;
            case o("ConsentTemplateFlow.type").ConsentTemplateFlow.UOOM:
                return o("UOOMConsentTemplateConfig").UOOMConsentTemplateConfig
        }
    }
    l.getConsentTemplateFlowConfig = e
}), 98)
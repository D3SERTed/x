__d("useConsentTemplateFlowConfig", ["ConsentTemplateFlowContext", "ConsentTemplateFlows", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useMemo;

    function u() {
        var e = o("ConsentTemplateFlowContext").useConsentTemplateFlow(),
            t = s(function() {
                return o("ConsentTemplateFlows").getConsentTemplateFlowConfig(e)
            }, [e]);
        return t
    }
    l.default = u
}), 98)
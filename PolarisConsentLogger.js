__d("PolarisConsentLogger", ["InstagramGdprConsentFlowActionsFalcoEvent", "InstagramGdprConsentFlowEntryFalcoEvent", "InstagramGdprConsentFlowFinishedFalcoEvent", "InstagramGdprConsentFlowViewFalcoEvent", "PolarisLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        r("InstagramGdprConsentFlowEntryFalcoEvent").log(function() {
            return o("PolarisLogger").getExtra(e)
        })
    }

    function s(e) {
        r("InstagramGdprConsentFlowActionsFalcoEvent").log(function() {
            return o("PolarisLogger").getExtra(e)
        })
    }

    function u(e) {
        r("InstagramGdprConsentFlowViewFalcoEvent").log(function() {
            return o("PolarisLogger").getExtra(e)
        })
    }

    function c(e) {
        r("InstagramGdprConsentFlowFinishedFalcoEvent").log(function() {
            return o("PolarisLogger").getExtra(e)
        })
    }

    function d(e) {}

    function m(e) {}
    l.logConsentFlowEntry = e, l.logConsentAction = s, l.logConsentView = u, l.logConsentFlowFinished = c, l.logConsentEmailSuccess = d, l.logConsentEmailFailure = m
}), 98)
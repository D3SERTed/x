__d("ConsentGCLLogger", ["GeneralizedConsentLoggingEventFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, o, a, i) {
        var l = {
            consent_identifier: n,
            event: String(e),
            event_data: t,
            experience_id: a,
            source: o,
            target: i
        };
        r("GeneralizedConsentLoggingEventFalcoEvent").log(function() {
            return l
        })
    }
    l.logGCLEvent = e
}), 98)
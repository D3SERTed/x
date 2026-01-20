__d("trackFBRegistrationConversion", ["ExecutionEnvironment", "PolarisFBPixel"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
        complete_registration: "CompleteRegistration"
    };

    function u() {
        (e || (e = r("ExecutionEnvironment"))).canUseDOM && o("PolarisFBPixel").trackEvent(s.complete_registration)
    }
    l.default = u
}), 98)
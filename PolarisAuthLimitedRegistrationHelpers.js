__d("PolarisAuthLimitedRegistrationHelpers", ["PolarisConfig", "YouthRegulationConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = function() {
            var e = r("YouthRegulationConfig").config;
            return !!(e != null && e != null && e.should_block_registration)
        },
        s = function() {
            return o("PolarisConfig").getCountryCode() === "KR"
        };
    l.hasRestrictedRegistration = e, l.shouldShowSouthKoreaTOS = s
}), 98)
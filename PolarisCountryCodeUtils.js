__d("PolarisCountryCodeUtils", ["PolarisConfig", "PolarisCountryCallingCodes", "memoize"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("memoize")(function() {
        var e = o("PolarisConfig").getCountryCode() === "internal" ? "US" : o("PolarisConfig").getCountryCode(),
            t = r("PolarisCountryCallingCodes").get(e != null ? e : "");
        return e != null && t != null ? {
            code: e,
            phoneCode: t
        } : null
    });

    function s(e) {
        var t = r("PolarisCountryCallingCodes").get(e || "");
        return e != null && t != null ? {
            code: e,
            phoneCode: t
        } : {
            code: "US",
            phoneCode: "1"
        }
    }

    function u(e) {
        return e.code + " +" + e.phoneCode
    }
    l.getInitialCountryCode = e, l.countryCodeFromCode = s, l.stringFromCountryCode = u
}), 98)
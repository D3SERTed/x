__d("PolarisBoostAdvantageAudienceUtils", ["PolarisBoostDefaultValues"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return !0
    }

    function s(e) {
        return (e == null ? void 0 : e.advantage_audience_status) === "ON"
    }

    function u(e) {
        var t, n = e.interests != null ? ((t = e.interests) == null ? void 0 : t.length) > 0 : !1;
        return n || e.targetGenders !== "ALL" || e.maxAge !== o("PolarisBoostDefaultValues").DEFAULT_MAX_AGE || e.minAge !== o("PolarisBoostDefaultValues").DEFAULT_MIN_AGE
    }

    function c(e) {
        return e != null ? e : o("PolarisBoostDefaultValues").DEFAULT_ADVANTAGE_AUDIENCE
    }

    function d(e) {
        return isNaN(e) ? o("PolarisBoostDefaultValues").DEFAULT_ADVANTAGE_AUDIENCE_MIN_MIN_AGE_CONSTRAINT : Math.max(o("PolarisBoostDefaultValues").DEFAULT_ADVANTAGE_AUDIENCE_MIN_MIN_AGE_CONSTRAINT, Math.min(e, o("PolarisBoostDefaultValues").DEFAULT_ADVANTAGE_AUDIENCE_MAX_MIN_AGE_CONSTRAINT))
    }
    l.getInAdvantageAudienceQE = e, l.getIsAdvantageAudienceOn = s, l.hasOptionalSuggestions = u, l.getAdvantageAudienceWithDefault = c, l.sanitizeMinAgeConstraint = d
}), 98)
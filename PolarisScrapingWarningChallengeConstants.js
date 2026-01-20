__d("PolarisScrapingWarningChallengeConstants", ["fbt", "PolarisExternalLink.react", "PolarisReportConstants", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = u.jsx(r("PolarisExternalLink.react"), {
            href: o("PolarisReportConstants").InstagramTermsOfUseUrl,
            children: s._( /*BTDS*/ "Terms of Use")
        }),
        d = s._( /*BTDS*/ "We've detected automated behavior on your account."),
        m = s._( /*BTDS*/ "To prevent your account from being temporarily restricted or permanently disabled, ensure that no other users or tools have access to your account and that you're following our {Terms of Use}.", [s._param("Terms of Use", c)]);
    l.SCRAPING_WARNING_INITIAL_DETECTED_BEHAVIOUR = d, l.SCRAPING_WARNING_MID_CONF_REMEDIATION_STEPS = m
}), 226)
__d("PolarisRestrictedRecaptchaChallengeConstants", ["fbt"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._( /*BTDS*/ "Help us confirm it's you"),
        u = s._( /*BTDS*/ "Follow the next steps to help us remove the restrictions on your account.");

    function c(e) {
        return e ? s._( /*BTDS*/ "We've noticed unusual activity from your account and have temporarily restricted certain actions until {date on which the restriction enrollment expires}.", [s._param("date on which the restriction enrollment expires", e)]) : s._( /*BTDS*/ "We've noticed unusual activity from your account and have temporarily restricted certain actions.")
    }
    l.RECAPTCHA_PAGE_TITLE = e, l.REMOVE_RESTRICTION_TEXT = u, l.buildUnusualActivityTextFBT = c
}), 226)
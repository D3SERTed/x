__d("PolarisRecaptchaChallengeConstants", ["fbt"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._( /*BTDS*/ "Help us confirm it's you"),
        u = s._( /*BTDS*/ "We noticed unusual activity from your account so we've logged you out."),
        c = s._( /*BTDS*/ "Follow the next steps to help us get you back into your account."),
        d = s._( /*BTDS*/ "We detected that you\u2019re logging in from an unknown browser. To confirm it\u2019s you, follow the next steps to log into your account."),
        m = s._( /*BTDS*/ "We detected that your password is weak, which may make it easy for others to guess. To confirm it\u2019s you, follow the next steps to log into your account. To avoid seeing this again, you can change your password in settings."),
        p = s._( /*BTDS*/ "Your Account Has Been Disabled"),
        _ = s._( /*BTDS*/ "Your account has been disabled. Follow the next steps within 30 days so you can request a review."),
        f = s._( /*BTDS*/ "Confirm it's you to login"),
        g = s._( /*BTDS*/ "Adding your number here lets Instagram use it to help you log in, protect our community, and assist you in accessing Instagram, but not for purposes such as suggesting friends or providing ads. Only you will see this number on your profile. If the number added here is provided elsewhere across Facebook Company Products, it may be used for other purposes including suggesting friends or providing ads.");

    function h(e) {
        return e <= 1 ? s._( /*BTDS*/ "Follow the next steps within 1 day so we can try to get you back into your account before it's disabled.") : s._( /*BTDS*/ "Follow the next steps within {number of days before user is disabled} days so we can try to get you back into your account before it's disabled.", [s._param("number of days before user is disabled", e)])
    }
    var y = s._( /*BTDS*/ "Confirm it\u2019s you to log in"),
        C = s._( /*BTDS*/ "Before we send you a code, we need to confirm it\u2019s you");
    l.RECAPTCHA_PAGE_TITLE = e, l.UNUSUAL_ACTIVITY_TEXT = u, l.GET_BACK_INTO_ACCOUNT_TEXT = c, l.GET_BACK_INTO_ACCOUNT_TEXT_FOR_WEB_LOGIN = d, l.GET_BACK_INTO_ACCOUNT_TEXT_FOR_WEB_LOGIN_WEAK_PASSWORD = m, l.RECAPTCHA_PAGE_TITLE_FOR_DESTINED_DISABLE_USER = p, l.GET_BACK_INTO_ACCOUNT_TEXT_FOR_DESTINED_DISABLE_USER = _, l.RECAPTCHA_PAGE_TITLE_DELAYED_DISABLE_VER = f, l.RECAPTCHA_MOBILE_NUMBER_USAGE_FOOTNOTE = g, l.buildGetBackIntoAccountTextDelayedDisabledVerFBT = h, l.RECAPTCHA_PAGE_TITLE_FOR_IG_FRICTION_CHALLENGE = y, l.RECAPTCHA_PAGE_SUBTITLE_FOR_IG_FRICTION_CHALLENGE = C
}), 226)
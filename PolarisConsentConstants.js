__d("PolarisConsentConstants", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = 5,
        l = 13,
        s = 25,
        u = 18,
        c = 2;

    function d(e) {
        var t = new Date,
            n = t.getDate() === 29 && t.getMonth() === 1 ? 28 : t.getDate();
        return {
            day: n,
            month: t.getMonth() + 1,
            year: t.getFullYear() - e
        }
    }
    var m = "https://help.instagram.com/176296189679904?ref=tos";
    i.MIN_SIGNUP_ATTEMPT_AGE = e, i.MIN_INSTAGRAM_AGE = l, i.DEFAULT_DATE_YEAR_OFFSET = s, i.MIN_ADULT_AGE = u, i.MAX_UNDER_AGE_SIGNUP_ATTEMPTS = c, i.getInitialDate = d, i.OTHER_OPTIONS_LINK = m
}), 66)
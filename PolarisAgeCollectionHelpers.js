__d("PolarisAgeCollectionHelpers", ["fbt", "PolarisAuthStrings", "PolarisConsentConstants", "PolarisDateHelpers", "PolarisWebStorage"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 36e5,
        u = 12 * e,
        c = "ig_gdpr_signup",
        d = "ig_failed_birthday_year_count",
        m = "https://help.instagram.com/155833707900388",
        p = "https://help.instagram.com/2387676754836493",
        _ = s._( /*BTDS*/ "Birthday"),
        f = s._( /*BTDS*/ "Birthdays"),
        g = s._( /*BTDS*/ "Birthdays on Instagram"),
        h = s._( /*BTDS*/ "Providing your birthday improves the features and ads you see, and helps us keep the Instagram community safe. You can find your birthday in your personal information account settings."),
        y = s._( /*BTDS*/ "Learn more"),
        C = s._( /*BTDS*/ "Birthday cupcake"),
        b = s._( /*BTDS*/ "We Couldn't Create an Account for You");

    function v(e) {
        return o("PolarisDateHelpers").getAge(e) >= o("PolarisConsentConstants").MIN_SIGNUP_ATTEMPT_AGE ? "" : o("PolarisAuthStrings").YOU_NEED_TO_PROVIDE_BIRTHDAY_TEXT
    }

    function S(e) {
        return o("PolarisDateHelpers").getAge(e) < o("PolarisConsentConstants").MIN_SIGNUP_ATTEMPT_AGE
    }

    function R(e) {
        return o("PolarisDateHelpers").getAge(e) >= o("PolarisConsentConstants").MIN_ADULT_AGE
    }

    function L(e) {
        return o("PolarisDateHelpers").getAge(e) < o("PolarisConsentConstants").MIN_INSTAGRAM_AGE
    }

    function E(e) {
        return o("PolarisDateHelpers").getAge(e) < o("PolarisConsentConstants").MIN_SIGNUP_ATTEMPT_AGE
    }

    function k(e, t) {
        return o("PolarisDateHelpers").dateTypeToDate(e) > o("PolarisDateHelpers").dateTypeToDate(t)
    }

    function I() {
        var e = r("PolarisWebStorage").getLocalStorage();
        if (e) {
            var t = e.getItem(c);
            if (t != null) {
                var n = JSON.parse(t),
                    o = 0,
                    a = null;
                return n.count != null && (o = Number(n.count)), n.timestamp != null && (a = Number(n.timestamp)), {
                    count: o,
                    timestamp: a
                }
            }
        }
    }

    function T() {
        var e = I();
        return e != null ? e.count : 0
    }

    function D() {
        var e = I();
        return e != null ? e.timestamp : null
    }

    function x(e) {
        e === void 0 && (e = Date.now());
        var t = T(),
            n = t + 1,
            o = JSON.stringify({
                count: n,
                timestamp: e
            }),
            a = r("PolarisWebStorage").getLocalStorage();
        a && r("PolarisWebStorage").setItemGuarded(a, c, o)
    }

    function $(e) {
        e === void 0 && (e = Date.now());
        var t = D();
        if (t != null && e - t > u) {
            var n = r("PolarisWebStorage").getLocalStorage();
            n && n.removeItem(c)
        }
    }

    function P(e) {
        var t = o("PolarisDateHelpers").dateStringToDateType(e);
        return t.year
    }

    function N(e) {
        return e >= o("PolarisDateHelpers").MIN_YEAR && e <= o("PolarisDateHelpers").MAX_YEAR
    }

    function M(e) {
        var t = P(e),
            n = r("PolarisWebStorage").getLocalStorage();
        if (n && N(t)) {
            var o, a = JSON.parse(w()),
                i = (o = a[t]) != null ? o : "0";
            a[t] = (parseInt(i, 10) + 1).toString(), r("PolarisWebStorage").setItemGuarded(n, d, JSON.stringify(a))
        }
    }

    function w() {
        var e = r("PolarisWebStorage").getLocalStorage();
        if (e) {
            var t;
            return (t = e.getItem(d)) != null ? t : "{}"
        }
        return "{}"
    }

    function A() {
        return T() >= o("PolarisConsentConstants").MAX_UNDER_AGE_SIGNUP_ATTEMPTS
    }

    function F() {
        return !1
    }
    l.AGE_SIGNUP_ATTEMPT_COOLDOWN = u, l.DATA_POLICY_LINK = m, l.BIRTHDAY_WHY_LINK = p, l.BIRTHDAY = _, l.BIRTHDAYS_HEADER = f, l.BIRTHDAYS_ON_IG_TITLE = g, l.BIRTHDAYS_ON_IG_BODY = h, l.LEARN_MORE = y, l.BIRTHDAY_ICON_ALT_TEXT = C, l.WE_COULDNT_CREATE_AN_ACC = b, l.getDOBInvalidInputMessage = v, l.isDOBInputAttemptDisabled = S, l.isUserOfAge = R, l.isUserUnderMinimumAge = L, l.isUserUnderAgeCheckpoint = E, l.isStatedAgeLowerThanTenure = k, l.getNumInvalidAgeAttempts = T, l.getLastAgeAttemptTimestamp = D, l.incrementNumInvalidAgeAttempts = x, l.maybeCooldownAgeAttempt = $, l.getYearFromBirthdayString = P, l.isValidYear = N, l.saveAgeWrongAttemptSignal = M, l.getFailedBirthdayYearCount = w, l.isAgeBlockedFromSignup = A, l.shouldShowAccountPrivacyScreen = F
}), 226)
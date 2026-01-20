__d("PolarisDateStrings", ["fbt"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = [s._( /*BTDS*/ "January"), s._( /*BTDS*/ "February"), s._( /*BTDS*/ "March"), s._( /*BTDS*/ "April"), s._( /*BTDS*/ "May"), s._( /*BTDS*/ "June"), s._( /*BTDS*/ "July"), s._( /*BTDS*/ "August"), s._( /*BTDS*/ "September"), s._( /*BTDS*/ "October"), s._( /*BTDS*/ "November"), s._( /*BTDS*/ "December")],
        u = s._( /*BTDS*/ "Month:"),
        c = s._( /*BTDS*/ "Day:"),
        d = s._( /*BTDS*/ "Year:"),
        m = s._( /*BTDS*/ "Month"),
        p = s._( /*BTDS*/ "Day"),
        _ = s._( /*BTDS*/ "Year");

    function f(t) {
        return e[t - 1]
    }

    function g(e) {
        return f(e.month).toString() + " " + e.day + ", " + e.year
    }

    function h(e) {
        return e === 0 ? s._( /*BTDS*/ "0 years old") : e === 1 ? s._( /*BTDS*/ "1 year old") : s._( /*BTDS*/ "{age} years old", [s._param("age", e)])
    }

    function y() {
        return s._( /*BTDS*/ "Use your own birthday, even if this account is for a business, a pet, or something else")
    }

    function C() {
        return s._( /*BTDS*/ "By continuing, you agree to Meta using your birthday to provide personalized experiences, age-appropriate experiences and ads, and to keep you and our community safe. Learn more in Meta\u2019s")
    }

    function b() {
        return s._( /*BTDS*/ "Privacy Policy")
    }
    var v = "https://www.facebook.com/privacy/policy",
        S = s._( /*BTDS*/ "Use your own birthday, even if this account is for a business, a pet, or something else. This won\u2019t be shown in your profile.");
    l.MONTH_LABEL = u, l.DAY_LABEL = c, l.YEAR_LABEL = d, l.MONTH_LABEL_WITHOUT_COLON = m, l.DAY_LABEL_WITHOUT_COLON = p, l.YEAR_LABEL_WITHOUT_COLON = _, l.getMonthName = f, l.getReadableDateString = g, l.getAgeText = h, l.getBirthdayDisclaimerText = y, l.getBirthdayTransparencyText = C, l.getPrivacyPolicyText = b, l.PRIVACY_POLICY_LINK = v, l.BIRTHDAY_DISCLAIMER_TEXT = S
}), 226)
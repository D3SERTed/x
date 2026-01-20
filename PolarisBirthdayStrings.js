__d("PolarisBirthdayStrings", ["fbt", "PolarisDateHelpers", "PolarisDateStrings"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._( /*BTDS*/ "Confirm Your Birthday");

    function u(e) {
        var t = o("PolarisDateStrings").getReadableDateString(e);
        return s._( /*BTDS*/ "Is {birthday} your birthday?", [s._param("birthday", t)])
    }

    function c(e) {
        var t = o("PolarisDateStrings").getAgeText(o("PolarisDateHelpers").getAge(e));
        return s._( /*BTDS*/ "Are you {age}?", [s._param("age", t)])
    }
    l.CONFIRM_YOUR_BIRTHDAY = e, l.getBirthdayConfirmationText = u, l.getBirthdayConfirmationAgeText = c
}), 226)
__d("PolarisSignupGetAPISignupFields", ["PolarisAgeCollectionHelpers", "PolarisDateHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = e.birthday != null ? o("PolarisDateHelpers").dateStringToDateType(e.birthday) : {};
        return babelHelpers.extends({}, t, {
            day: n.day != null ? String(n.day) : void 0,
            failedBirthdayYearCount: o("PolarisAgeCollectionHelpers").getFailedBirthdayYearCount(),
            fullName: e.fullName,
            month: n.month != null ? String(n.month) : void 0,
            optIntoOneTap: e.optIntoOneTap,
            password: e.password,
            username: e.username,
            year: n.year != null ? String(n.year) : void 0
        })
    }
    l.getAPISignupFields = e
}), 98)
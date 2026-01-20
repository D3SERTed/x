__d("polarisGenderReducer", ["PolarisGenderState"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        customGender: "",
        gender: o("PolarisGenderState").GENDER_ENUM.UNSPECIFIED,
        requestInFlight: !1
    };

    function s(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "GENDER_INFO_LOADED":
            case "GENDER_INFO_UPDATE_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    customGender: n.customGender,
                    gender: n.gender,
                    requestInFlight: !1
                });
            case "GENDER_INFO_UPDATE_REQUESTED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !0
                });
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.genderReducer = s
}), 98)
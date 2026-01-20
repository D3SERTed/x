__d("PolarisGenderState", ["PolarisProfileEditStrings"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
            CUSTOM: "4",
            FEMALE: "2",
            MALE: "1",
            UNSPECIFIED: "3"
        },
        u = {
            CUSTOM: {
                label: (e = o("PolarisProfileEditStrings")).GENDER_LABEL_CUSTOM,
                order: 2,
                value: s.CUSTOM
            },
            FEMALE: {
                label: e.GENDER_LABEL_FEMALE,
                order: 0,
                value: s.FEMALE
            },
            MALE: {
                label: e.GENDER_LABEL_MALE,
                order: 1,
                value: s.MALE
            },
            UNSPECIFIED: {
                label: e.GENDER_LABEL_PREFER_NOT_TO_SAY,
                order: 3,
                value: s.UNSPECIFIED
            }
        };

    function c(e, t) {
        switch (e) {
            case u.CUSTOM.value:
                return t;
            case u.MALE.value:
                return u.MALE.label;
            case u.FEMALE.value:
                return u.FEMALE.label;
            case u.UNSPECIFIED.value:
                return u.UNSPECIFIED.label;
            default:
                return null
        }
    }
    l.GENDER_ENUM = s, l.GENDER_OPTIONS = u, l.getGenderString = c
}), 98)
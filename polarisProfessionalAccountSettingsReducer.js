__d("polarisProfessionalAccountSettingsReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        isEdited: !1,
        proOnboardingContactOptionsSaved: !1,
        requestInFlight: !1
    };

    function l(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "SET_IS_EDITED":
                return babelHelpers.extends({}, t, {
                    isEdited: n.isEdited
                });
            case "SET_PRO_ACCOUNT_SETTINGS_PAGE_REQUEST_IN_FLIGHT":
                return babelHelpers.extends({}, t, {
                    requestInFlight: n.requestInFlight
                });
            case "SET_CATEGORY_NAME":
                return babelHelpers.extends({}, t, {
                    categoryName: n.categoryName
                });
            case "SET_CATEGORY_ID":
                return babelHelpers.extends({}, t, {
                    categoryId: n.categoryId
                });
            case "PRO_ONBOARDING_CONTACT_OPTIONS_SAVED":
                return babelHelpers.extends({}, t, {
                    proOnboardingContactOptionsSaved: n.proOnboardingContactOptionsSaved
                });
            default:
                return t
        }
    }
    i.INITIAL_STATE = e, i.professionalAccountSettingsReducer = l
}), 66)
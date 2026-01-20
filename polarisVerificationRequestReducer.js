__d("polarisVerificationRequestReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        accountCategories: {},
        formSubmissionError: null,
        isSubmissionInProgress: !1,
        user: null
    };

    function l(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "VERIFICATION_PAGE_LOADED":
                return babelHelpers.extends({}, e, {
                    accountCategories: n.accountCategories,
                    user: n.user
                });
            case "VERIFICATION_REQUEST_ATTEMPT":
                return babelHelpers.extends({}, t, {
                    formSubmissionError: null,
                    isSubmissionInProgress: !0
                });
            case "VERIFICATION_REQUEST_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    formSubmissionError: null,
                    isSubmissionInProgress: !1
                });
            case "VERIFICATION_REQUEST_FAILED":
                return babelHelpers.extends({}, t, {
                    formSubmissionError: n.reason,
                    isSubmissionInProgress: !1
                });
            default:
                return t
        }
    }
    i.INITIAL_STATE = e, i.verificationRequestReducer = l
}), 66)
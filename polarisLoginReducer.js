__d("polarisLoginReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        deletionDate: null,
        deletionNonce: null,
        errorMessage: null,
        igUsername: null,
        requestInFlight: !1,
        showSSODisabledModal: !1,
        source: null,
        ssoFbName: null,
        submissionCount: 0,
        userId: null,
        wasPasswordJustReset: !1
    };

    function l(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "LOGIN_OR_SIGNUP_PAGE_LOADED":
                return babelHelpers.extends({}, e, {
                    source: n.source,
                    wasPasswordJustReset: n.confirmReset
                });
            case "NAVIGATION_ACCOUNT_SWITCHER_OPEN":
                return babelHelpers.extends({}, e, {
                    source: n.source
                });
            case "LOGIN_ATTEMPTED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !0,
                    userId: n.userId
                });
            case "FB_LOGIN_ATTEMPTED":
                return babelHelpers.extends({}, t, {
                    igUsername: n.igUsername,
                    requestInFlight: !0,
                    userId: n.fbUserId
                });
            case "ACCOUNT_DELETED":
                return babelHelpers.extends({}, t, {
                    deletionDate: n.deletionDate,
                    deletionNonce: n.deletionNonce
                });
            case "LOGIN_FAILED":
            case "FB_LOGIN_FAILED":
                return babelHelpers.extends({}, t, {
                    errorMessage: n.errorDescription,
                    requestInFlight: !1,
                    submissionCount: t.submissionCount + 1,
                    userId: null
                });
            default:
                return t
        }
    }
    i.default = l
}), 66)
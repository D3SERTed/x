__d("polarisFxAuthReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        appId: null,
        blob: null,
        errorMessage: null,
        etoken: null,
        profilePicUrl: null,
        requestInFlight: !1,
        token: null,
        twoFacRequired: !1,
        username: null
    };

    function l(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "FX_AUTH_LOGIN_ATTEMPTED":
                return babelHelpers.extends({}, t, {
                    appId: n.appId,
                    errorMessage: null,
                    etoken: n.etoken,
                    requestInFlight: !0
                });
            case "FX_AUTH_LOGIN_FAILED":
                return babelHelpers.extends({}, t, {
                    errorMessage: n.errorDescription,
                    requestInFlight: !1
                });
            case "FX_AUTH_LOGIN_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    blob: n.blob,
                    errorMessage: null,
                    profilePicUrl: n.profilePicUrl,
                    requestInFlight: !1,
                    token: n.token,
                    twoFacRequired: !1,
                    username: n.username
                });
            case "FX_AUTH_LOGOUT":
                return babelHelpers.extends({}, t, {
                    blob: null,
                    profilePicUrl: null,
                    requestInFlight: !1,
                    token: null,
                    twoFacRequired: !1,
                    username: null
                });
            case "FX_AUTH_CONFIRMED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !0
                });
            case "FX_AUTH_TWO_FACTOR_REQUIRED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !1,
                    twoFacRequired: !0
                });
            default:
                return t
        }
    }
    i.INITIAL_STATE = e, i.fxAuthReducer = l
}), 66)
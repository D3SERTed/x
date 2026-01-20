__d("polarisFxSSOReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        fbProfile: null,
        igProfiles: null,
        requestInFlight: !1,
        ssoUsername: null
    };

    function l(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "FX_LINKED_USERS_REQUESTED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !0
                });
            case "FX_LINKED_USERS_RECEIVED":
                return babelHelpers.extends({}, t, {
                    fbProfile: n.fbProfile,
                    igProfiles: n.igProfiles,
                    requestInFlight: !1
                });
            case "FX_LINKED_USERS_FAILED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !1
                });
            case "FX_IG_SSO_ATTEMPTED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !0,
                    ssoUsername: n.ssoUsername
                });
            case "FX_IG_SSO_FAILED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !1,
                    ssoUsername: n.ssoUsername
                });
            case "FX_IG_SSO_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !1,
                    ssoUsername: n.ssoUsername
                });
            default:
                return t
        }
    }
    i.INITIAL_STATE = e, i.fxSSOReducer = l
}), 66)
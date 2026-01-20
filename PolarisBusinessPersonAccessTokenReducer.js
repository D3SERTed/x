__d("PolarisBusinessPersonAccessTokenReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        businessPersonAccessToken: null,
        isFetching: !1,
        remainingAttempts: 3
    };

    function l(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "INIT_BUSINESS_PERSON_ACCESS_TOKEN":
                return babelHelpers.extends({}, t, {
                    isFetching: !0
                });
            case "FAIL_INIT_BUSINESS_PERSON_ACCESS_TOKEN":
                return babelHelpers.extends({}, t, {
                    isFetching: !1,
                    remainingAttempts: n.remainingAttempts
                });
            case "SUCCESS_INIT_BUSINESS_PERSON_ACCESS_TOKEN":
                return babelHelpers.extends({}, t, {
                    businessPersonAccessToken: n.businessPersonAccessToken,
                    isFetching: !1
                });
            default:
                return t
        }
    }
    i.INITIAL_STATE = e, i.businessPersonAccessTokenReducer = l
}), 66)
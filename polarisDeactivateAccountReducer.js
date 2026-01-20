__d("polarisDeactivateAccountReducer", ["vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        errorMessage: null,
        loading: !1
    };

    function s(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "DEACTIVATE_ACCOUNT_PAGE_LOADED":
                return r("vulture")("3NlSPops4-r0pHqM9koHOEGQCsw="), babelHelpers.extends({}, t, {
                    errorMessage: null,
                    loading: !1
                });
            case "DEACTIVATE_ACCOUNT_REQUESTED":
                return r("vulture")("juNqZ0U9J0cl0g5QsHyeTouYGv4="), babelHelpers.extends({}, t, {
                    errorMessage: null,
                    loading: !0
                });
            case "DEACTIVATE_ACCOUNT_FAILED":
                return r("vulture")("3qoALwTKDZTOOSLXxo6dzfXd0lg="), babelHelpers.extends({}, t, {
                    errorMessage: n.errorMessage,
                    loading: !1
                });
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.deactivateAccountReducer = s
}), 98)
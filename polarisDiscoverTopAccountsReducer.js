__d("polarisDiscoverTopAccountsReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        isLoading: !1,
        topAccounts: []
    };

    function l(e, t) {
        return [].concat(e.topAccounts, t)
    }

    function s(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "DISCOVER_TOP_ACCOUNTS_LOADED": {
                var r = (n.users || []).map(function(e) {
                    return e.id
                });
                return babelHelpers.extends({}, t, {
                    isLoading: !1,
                    topAccounts: l(e, r)
                })
            }
            case "DISCOVER_TOP_ACCOUNTS_REQUESTED":
                return babelHelpers.extends({}, t, {
                    isLoading: !0
                });
            case "DISCOVER_TOP_ACCOUNTS_FAILED":
                return babelHelpers.extends({}, t, {
                    isLoading: !1
                });
            default:
                return t
        }
    }
    i.INITIAL_STATE = e, i.discoverTopAccountsReducer = s
}), 66)
__d("polarisContactHistoryReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        contactHistory: [],
        contactsToDelete: [],
        deleteFailed: !1,
        loadFailed: !1
    };

    function l(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "CONTACT_HISTORY_LOADED":
                return babelHelpers.extends({}, t, {
                    contactHistory: n.contacts,
                    loadFailed: !1
                });
            case "LOAD_CONTACT_HISTORY_FAILED":
                return babelHelpers.extends({}, t, {
                    contactHistory: [],
                    loadFailed: !0
                });
            case "DELETE_CONTACT_HISTORY_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    contactsToDelete: [],
                    deleteFailed: !1
                });
            case "DELETE_CONTACT_HISTORY_FAILED":
                return babelHelpers.extends({}, t, {
                    deleteFailed: !0
                });
            default:
                return t
        }
    }
    i.INITIAL_STATE = e, i.contactHistoryReducer = l
}), 66)
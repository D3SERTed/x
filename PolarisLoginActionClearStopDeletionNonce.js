__d("PolarisLoginActionClearStopDeletionNonce", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e() {
        return function(e, t) {
            e({
                deletionDate: null,
                deletionNonce: null,
                type: "ACCOUNT_DELETED"
            })
        }
    }
    i.clearStopDeletionNonce = e
}), 66)
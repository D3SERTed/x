__d("LSHandleTaskSendFailureForQueue2", ["I64", "LSSyncStoredProcedureUtils", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e, t, n) {
        return u.apply(this, arguments)
    }

    function u() {
        return u = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, r) {
            yield o("LSSyncStoredProcedureUtils").incrementPendingTasksTaskFailureCount(t, n, r), yield o("LSSyncStoredProcedureUtils").incrementNetworkRequestsTaskFailureCount(t, n, (e || (e = o("I64"))).neg_one), yield o("LSSyncStoredProcedureUtils").closeEpoch(t, n, e.neg_one)
        }), u.apply(this, arguments)
    }
    l.default = s
}), 98)
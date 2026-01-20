__d("LSHandleTaskSuccessOpsDownloadFailureForQueue", ["I64", "ReQL", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e, t) {
        return u.apply(this, arguments)
    }

    function u() {
        return u = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n) {
            var r = yield t.network_requests.get(n, (e || (e = o("I64"))).neg_one);
            r != null && r.epochId != null && (yield t.network_requests.delete(n, (e || (e = o("I64"))).neg_one));
            var a = yield o("ReQL").firstAsync(o("ReQL").fromTableAscending(t.pending_tasks.index("queueNameTaskId")).getKeyRange(n));
            a != null && (yield t.pending_tasks.delete(a.taskId))
        }), u.apply(this, arguments)
    }
    l.default = s
}), 98)
__d("MWPBeginHandlingPendingTasksForQueue", ["LSBeginHandlingFireForgetTasksForQueueStoredProcedure", "LSBeginHandlingPendingTasksForQueue2", "LSFactory", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return s.apply(this, arguments)
    }

    function s() {
        return s = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var o = t.fireAndForgetTask,
                a = t.ignoreSoftDelay,
                l = t.queueName,
                s = yield e.runInTransaction((function() {
                    var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                        if (o === !0) {
                            var t = yield r("LSBeginHandlingFireForgetTasksForQueueStoredProcedure")(r("LSFactory")(e), {
                                queueName: l
                            }), n = t[0];
                            return [n]
                        }
                        return r("LSBeginHandlingPendingTasksForQueue2")(e, {
                            ignoreSoftDelay: a,
                            queueName: l
                        })
                    });
                    return function(t) {
                        return e.apply(this, arguments)
                    }
                })(), "readwrite", void 0, void 0, i.id + ":37");
            return s
        }), s.apply(this, arguments)
    }
    l.default = e
}), 98)
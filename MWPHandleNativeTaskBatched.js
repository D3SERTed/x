__d("MWPHandleNativeTaskBatched", ["FBLogger", "I64", "LSHandleTaskSendSuccessForQueue2", "LSJson", "LSShape", "LSSyncStoredProcedureUtils", "LSVec", "MWPExecuteTaskBridge", "Promise", "QuickPerformanceLogger", "asyncToGeneratorRuntime", "getErrorSafe", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = new Set;

    function d(e) {
        try {
            var t = e.payload !== "" ? o("LSJson").parse(e.payload) : "";
            return t
        } catch (t) {
            throw r("FBLogger")("messenger_web").catching(r("getErrorSafe")(t)).mustfix("[LS] parseLSTaskReqType: Error parsing native task payload for queue: %s, falling back to null payload", e.queue_name)
        }
    }

    function m(e, t, n) {
        return p.apply(this, arguments)
    }

    function p() {
        return p = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a, l) {
            if (c.has((u || (u = o("I64"))).to_string(a.task_id))) return r("FBLogger")("messenger_web").warn("[LS] MWPHAndleNativeTask: Task is already being processed, skipping"), (s || (s = n("Promise"))).resolve();
            c.add((u || (u = o("I64"))).to_string(a.task_id));
            var m = u.to_float(a.task_id),
                p = r("qpl")._(164763515, "1216");
            if ((e || (e = r("QuickPerformanceLogger"))).markerStart(p, m), a.label == null) return r("FBLogger")("messenger_web").warn("[LS] MWPHandleNativeTask: Cannot find a handler for task if task label is empty"), (e || (e = r("QuickPerformanceLogger"))).markerPoint(p, "null_task_label", {
                instanceKey: m
            }), e.markerEnd(p, 3, m), c.delete((u || (u = o("I64"))).to_string(a.task_id)), t.runInTransaction(function(e) {
                return e.pending_tasks.delete(a.task_id)
            }, "readwrite", void 0, void 0, i.id + ":82");
            var _;
            try {
                (e || (e = r("QuickPerformanceLogger"))).markerPoint(p, "parse_task", {
                    instanceKey: m
                }), _ = d(a)
            } catch (t) {
                (e || (e = r("QuickPerformanceLogger"))).markerPoint(p, "parse_task_failed", {
                    instanceKey: m
                }), r("FBLogger")("messenger_web").catching(r("getErrorSafe")(t)), c.delete((u || (u = o("I64"))).to_string(a.task_id));
                return
            }
            var f = a.label;
            e.markerAnnotate(p, {
                string: {
                    source: "MWPHandleNativeTaskBatched_handleTask",
                    taskName: f
                }
            }, {
                instanceKey: m
            });
            try {
                (e || (e = r("QuickPerformanceLogger"))).markerPoint(p, "task_execute", {
                    instanceKey: m
                }), yield o("MWPExecuteTaskBridge").executeTask(_, {
                    actorID: l,
                    event: p,
                    source: "MWPHandleNativeTaskBatched_handleTask",
                    taskID: (u || (u = o("I64"))).to_float(a.task_id)
                }, f), yield t.runInTransaction(function(e) {
                    return e.pending_tasks.delete(a.task_id)
                }, "readwrite", void 0, void 0, i.id + ":131"), e.markerEnd(p, 2, m)
            } catch (l) {
                yield t.runInTransaction((function() {
                    var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                        var t = yield e.pending_tasks.get(a.task_id);
                        if (t != null) return o("LSSyncStoredProcedureUtils").incrementPendingTaskFailureCount(e, t)
                    });
                    return function(t) {
                        return e.apply(this, arguments)
                    }
                })(), "readwrite", void 0, void 0, i.id + ":142"), (e || (e = r("QuickPerformanceLogger"))).markerPoint(p, "task_execute_failed", {
                    instanceKey: m
                }), e.markerEnd(p, 3, m), r("FBLogger")("messenger_web").catching(r("getErrorSafe")(l)).mustfix("Error handling native task for %s.", a.label)
            }
            c.delete(u.to_string(a.task_id))
        }), p.apply(this, arguments)
    }

    function _(e, t, n) {
        return f.apply(this, arguments)
    }

    function f() {
        return f = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, a) {
            var l = t.network_payload,
                c = t.queue_name;
            if (l == null) return r("FBLogger")("messenger_web").warn("[LS] MWPHAndleNativeTask: network_payload is empty, there's nothing to handle"), (s || (s = n("Promise"))).resolve();
            var d = o("LSShape").toRecord(l),
                p = r("LSVec").toArray(d.tasks).map(function(e) {
                    return o("LSShape").toRecord(e)
                }),
                _ = p.map(function(t) {
                    return m(e, t, a)
                });
            try {
                yield(s || (s = n("Promise"))).all(_), yield e.runInTransaction(function(e) {
                    return r("LSHandleTaskSendSuccessForQueue2")(e, c)
                }, "readwrite", void 0, void 0, i.id + ":185")
            } catch (t) {
                r("FBLogger")("messenger_web").warn("[LS] MWPHAndleNativeTask: tasks network_payload is empty, there's nothing to handle", c);
                try {
                    yield e.runInTransaction((function() {
                        var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                            yield o("LSSyncStoredProcedureUtils").incrementNetworkRequestsTaskFailureCount(e, c, (u || (u = o("I64"))).neg_one), yield o("LSSyncStoredProcedureUtils").closeEpoch(e, c, u.neg_one)
                        });
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    })(), "readwrite", void 0, void 0, i.id + ":195")
                } catch (e) {
                    r("FBLogger")("messenger_web").catching(r("getErrorSafe")(e)).mustfix("[LS] Error bumping failure cound for task")
                }
            }
        }), f.apply(this, arguments)
    }
    var g = {
        handleLSWork: _
    };
    l.default = g
}), 98)
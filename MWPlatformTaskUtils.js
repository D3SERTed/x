__d("MWPlatformTaskUtils", ["FBLogger", "I64", "JSScheduler", "MetaConfig", "Promise", "ReQL", "asyncToGeneratorRuntime", "getErrorSafe", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;

    function c(e, t) {
        function a() {
            return i.apply(this, arguments)
        }

        function i() {
            return i = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                try {
                    yield e(t)
                } catch (e) {
                    var n = r("getErrorSafe")(e);
                    r("FBLogger")("messenger_web").catching(n).warn("Failed to calculate work for task queue %s", t.queueName)
                }
            }), i.apply(this, arguments)
        }
        if ((u || (u = o("I64"))).gt(t.priority, (u || (u = o("I64"))).zero) && r("MetaConfig")._("78")) {
            var l = function() {
                var e = a()
            };
            (s || (s = r("JSScheduler"))).scheduleLoggingPriCallback(l)
        } else r("promiseDone")(a())
    }

    function d(e, t) {
        return m.apply(this, arguments)
    }

    function m() {
        return m = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            try {
                yield e(t)
            } catch (e) {
                var n = r("getErrorSafe")(e);
                r("FBLogger")("messenger_web").catching(n).warn("Failed to calculate work for fire forget queue %s", t.queueName)
            }
        }), m.apply(this, arguments)
    }

    function p(e, t) {
        var r = new Set,
            a = [],
            i = [];
        return i.push(e.tables.pending_tasks.index("queueNameTaskId").subscribe(function(e, t) {
            var n, i;
            if (t.operation === "delete") {
                r.add(e[0]);
                return
            }
            var l = t.operation === "put" && t.prevValue == null || t.operation === "add",
                s = t.operation === "put" && (u || (u = o("I64"))).compare(t.value.failureCount, (n = (i = t.prevValue) == null ? void 0 : i.failureCount) != null ? n : (u || (u = o("I64"))).zero) > 0;
            (l || s) && r.add(t.value.queueName), (t.operation === "add" && t.value.dataTraceId == null || t.value.dataTraceId === "") && a.push(t.value)
        })), i.push(e.tables.network_requests.subscribe(function(e, t) {
            var n = e[0];
            n !== "" && (t.operation === "delete" || t.value.epochId == null) && r.add(n)
        })), i.push(e.subscribeToCommit(function() {
            var i = Array.from(r);
            r.clear(), a = [], i.forEach((function() {
                var r = n("asyncToGeneratorRuntime").asyncToGenerator(function*(n) {
                    var r = yield o("ReQL").firstAsync(o("ReQL").fromTableAscending(e.tables.pending_tasks.index("queueNameTaskId")).bounds({
                        gte: [n]
                    }));
                    r != null && c(t, r)
                });
                return function(e) {
                    return r.apply(this, arguments)
                }
            })())
        })), i
    }

    function _(e, t) {
        r("promiseDone")(n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            var n = yield o("ReQL").toArrayAsync(o("ReQL").fromTableAscending(e.tables.pending_tasks)), r = new Set;
            for (var a of n) r.has(a.queueName) || (r.add(a.queueName), c(t, a))
        })())
    }

    function f(t, a) {
        r("promiseDone")(n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            var l = yield o("ReQL").toArrayAsync(o("ReQL").fromTableAscending(t.tables.pending_fire_and_forget_tasks));
            yield(e || (e = n("Promise"))).all(l.map(function(e) {
                return d(a, e)
            })), r("promiseDone")(t.runInTransaction(function(t) {
                return (e || (e = n("Promise"))).all(l.map(function(e) {
                    return t.pending_fire_and_forget_tasks.delete(e.taskId)
                }))
            }, "readwrite", "background", void 0, i.id + ":199"))
        })())
    }

    function g(e, t) {
        var n = !1,
            r = [];
        return r.push(e.tables.pending_fire_and_forget_tasks.subscribe(function(e, t) {
            if (t.operation !== "delete") {
                var r = t.operation === "put" && t.prevValue == null || t.operation === "add";
                r && (n = !0)
            }
        })), r.push(e.subscribeToCommit(function() {
            n && f(e, t), n = !1
        })), r
    }
    l.checkQueuesWhenPendingTaskTableUpdates = p, l.checkAllPendingTasksForWork = _, l.checkAllFireForgetTasksForWork = f, l.checkQueuesWhenPendingFireForgetTaskTableUpdates = g
}), 98)
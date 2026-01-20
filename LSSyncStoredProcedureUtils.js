__d("LSSyncStoredProcedureUtils", ["I64", "ReQL", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e, t, n) {
        return u.apply(this, arguments)
    }

    function u() {
        return u = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, r) {
            var a = r != null ? (e || (e = o("I64"))).of_float(Date.now() + r) : n.minTimeToSyncTimestampMs;
            yield t.pending_tasks.put(babelHelpers.extends({}, n, {
                failureCount: (e || (e = o("I64"))).add(n.failureCount, e.one),
                minTimeToSyncTimestampMs: a
            }))
        }), u.apply(this, arguments)
    }

    function c(e, t, n) {
        return d.apply(this, arguments)
    }

    function d() {
        return d = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n) {
            var r = yield o("ReQL").firstAsync(o("ReQL").fromTableAscending(e.pending_tasks.index("queueNameTaskId")).getKeyRange(t));
            if (r != null) return s(e, r, n)
        }), d.apply(this, arguments)
    }

    function m(e, t, n) {
        return p.apply(this, arguments)
    }

    function p() {
        return p = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, r) {
            var a = yield t.network_requests.get(n, r);
            a != null && (yield t.network_requests.put(babelHelpers.extends({}, a, {
                failureCount: (e || (e = o("I64"))).add(a == null ? void 0 : a.failureCount, e.one)
            })))
        }), p.apply(this, arguments)
    }

    function _(e, t, n) {
        return f.apply(this, arguments)
    }

    function f() {
        return f = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n) {
            var r = yield e.network_requests.get(t, n);
            r != null && (yield e.network_requests.put(babelHelpers.extends({}, r, {
                epochId: void 0,
                networkTaskIdentifier: void 0
            })))
        }), f.apply(this, arguments)
    }
    l.incrementPendingTaskFailureCount = s, l.incrementPendingTasksTaskFailureCount = c, l.incrementNetworkRequestsTaskFailureCount = m, l.closeEpoch = _
}), 98)
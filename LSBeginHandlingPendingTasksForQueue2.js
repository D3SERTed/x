__d("LSBeginHandlingPendingTasksForQueue2", ["I64", "LSFactory", "LSIntEnum", "LSPendingTasksPluginType", "LSSerializeTaskStoredProcedure", "LSShape", "LSVec", "Promise", "ReQL", "XPlatReactCrypto", "asyncToGeneratorRuntime", "gkx", "isNativeTask"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = 500,
        d = 3e4,
        m = 5,
        p = 100,
        _ = 7;

    function f(e, t) {
        return g.apply(this, arguments)
    }

    function g() {
        return g = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var n = yield e.lightspeed_task_context.get(t);
            return n == null || n.requiresAuthentication
        }), g.apply(this, arguments)
    }

    function h(e, t) {
        return y.apply(this, arguments)
    }

    function y() {
        return y = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var n = yield o("ReQL").firstAsync(o("ReQL").fromTableAscending(e.pending_tasks.index("queueNameTaskId")).getKeyRange(t));
            return n == null ? {
                context: void 0,
                failureCount: (s || (s = o("I64"))).neg_one,
                httpUrlOverride: void 0,
                minTimeToSyncTimestampMs: s.neg_one,
                pluginType: (u || (u = o("LSIntEnum"))).ofNumber(r("LSPendingTasksPluginType").LS_BROKER),
                queueName: ""
            } : n
        }), y.apply(this, arguments)
    }

    function C(e, t) {
        return b.apply(this, arguments)
    }

    function b() {
        return b = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var n = yield o("ReQL").firstAsync(o("ReQL").fromTableAscending(e.network_requests).getKeyRange(t));
            return n == null ? 0 : (s || (s = o("I64"))).to_float(n.lastSyncRequestTimestampMs)
        }), b.apply(this, arguments)
    }

    function v(e, t, n) {
        var r = (s || (s = o("I64"))).equal(e.failureCount, (s || (s = o("I64"))).zero) || t;
        if (r) return 0;
        var a = (s || (s = o("I64"))).to_float(e.failureCount) > _ ? (s || (s = o("I64"))).to_float(e.failureCount) - _ : (s || (s = o("I64"))).to_float(e.failureCount),
            i = Math.min((1 << Math.min(a - 1, _)) * c, d),
            l = n + i;
        return Math.max(l - Date.now(), 0)
    }

    function S() {
        var e = Array.from(o("XPlatReactCrypto").getRandomValues(new Uint32Array(2)));
        return e[0] >>>= 1, (s || (s = o("I64"))).add(s.lsl_(s.of_float(e[0]), 32), s.of_float(e[1]))
    }

    function R() {
        var e = (s || (s = o("I64"))).of_float(Date.now());
        return s.and_(s.or_(s.lsl_(e, 22), s.and_(S(), s.castExn([0, 4194303]))), s.castExn([2147483647, 4294967295]))
    }

    function L(e, t) {
        return E.apply(this, arguments)
    }

    function E() {
        return E = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var n = R(),
                r = yield e.network_requests.get(t, (s || (s = o("I64"))).neg_one);
            return r == null ? yield e.network_requests.add({
                epochId: n,
                failureCount: (s || (s = o("I64"))).zero,
                lastSentTimestampMs: s.zero,
                lastSyncRequestTimestampMs: s.of_float(Date.now()),
                syncDatabaseId: s.neg_one,
                taskQueueName: t
            }): yield e.network_requests.put(babelHelpers.extends({}, r, {
                epochId: n,
                lastSyncRequestTimestampMs: (s || (s = o("I64"))).of_float(Date.now())
            })), n
        }), E.apply(this, arguments)
    }

    function k(e, t) {
        return I.apply(this, arguments)
    }

    function I() {
        return I = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            return (yield o("ReQL").firstAsync(o("ReQL").fromTableAscending(e.network_requests).getKeyRange(t).filter(function(e) {
                return e.epochId != null
            }))) != null
        }), I.apply(this, arguments)
    }

    function T(e, t, n) {
        var r = (s || (s = o("I64"))).to_float(e.minTimeToSyncTimestampMs),
            a = Date.now(),
            i = r - a,
            l = i <= 0;
        return l ? v(e, t, n) : i
    }

    function D(e) {
        return e.httpUrlOverride != null || (s || (s = o("I64"))).to_float(e.failureCount) > _
    }

    function x(e) {
        return e.timeoutTimestampMs != null ? (s || (s = o("I64"))).to_float(e.timeoutTimestampMs) <= Date.now() : !1
    }

    function $(e) {
        return e === "90" || e === "130" || e === "153"
    }

    function P(e, t, n, r, o) {
        var a = o === 0 ? void 0 : o;
        return {
            failureCount: a,
            label: e,
            payload: t,
            queueName: n,
            taskId: r
        }
    }

    function N(e, t, n) {
        return M.apply(this, arguments)
    }

    function M() {
        return M = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n) {
            var a = yield r("LSSerializeTaskStoredProcedure")(r("LSFactory")(e), {
                requiresAuthentication: n,
                taskId: t.taskId,
                taskLabel: t.context,
                taskValue: t.taskValue
            }), i = a[0], l = a[1], u = a[2], c = a[3];
            return i == null ? c != null ? {
                minRetryDelayMs: c
            } : void 0 : P(l, i, t.queueName, t.taskId, (s || (s = o("I64"))).to_float(t.failureCount))
        }), M.apply(this, arguments)
    }

    function w(e, t, n) {
        return A.apply(this, arguments)
    }

    function A() {
        return A = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n) {
            if (t.context == null) {
                yield e.pending_tasks.delete(t.taskId);
                return
            }
            var r = x(t);
            if (r) {
                yield e.pending_tasks.delete(t.taskId);
                return
            }
            return N(e, t, n)
        }), A.apply(this, arguments)
    }

    function F(e, t) {
        var n = t >= (r("gkx")("26373") && e === String(207) ? p : m) || $(e);
        return !n
    }

    function O(e, t) {
        return B.apply(this, arguments)
    }

    function B() {
        return B = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var n = yield e.pending_tasks.get(t.taskId);
            n != null && (s || (s = o("I64"))).equal(t.firstExecutedTimestampMs, (s || (s = o("I64"))).zero) && (yield e.pending_tasks.put(babelHelpers.extends({}, n, {
                firstExecutedTimestampMs: (s || (s = o("I64"))).of_float(Date.now())
            })))
        }), B.apply(this, arguments)
    }

    function W(e, t) {
        return q.apply(this, arguments)
    }

    function q() {
        return q = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, r) {
            if (r.length === 0) return {
                epochId: void 0,
                tasks: []
            };
            var a = [],
                i = r[0].httpUrlOverride,
                l = (yield(e || (e = n("Promise"))).all(r.map(function(e) {
                    return f(t, e.taskId)
                }))).some(Boolean);
            for (var u of r) {
                var c = u.httpUrlOverride === i,
                    d = (yield f(t, u.taskId)) === l;
                if (yield O(t, u), !c || !d) break;
                var m = yield w(t, u, l);
                if (m != null && m.payload != null) a.push(m);
                else if ((m == null ? void 0 : m.minRetryDelayMs) != null) {
                    var p = yield t.pending_tasks.get(u.taskId);
                    if (p != null) {
                        var _;
                        yield t.pending_tasks.put(babelHelpers.extends({}, p, {
                            failureCount: (s || (s = o("I64"))).add((_ = p.failureCount) != null ? _ : (s || (s = o("I64"))).zero, s.one),
                            minTimeToSyncTimestampMs: s.add(m.minRetryDelayMs, s.of_float(Date.now()))
                        }))
                    }
                } else yield t.pending_tasks.delete(u.taskId);
                if (!F(u.context, a.length)) break
            }
            return {
                epochId: void 0,
                tasks: a
            }
        }), q.apply(this, arguments)
    }

    function U(e, t, n, r, o) {
        return V.apply(this, arguments)
    }

    function V() {
        return V = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, r, o) {
            o === void 0 && (o = !0);
            var a = yield W(e, t), i = a.tasks;
            if (i.length === 0) return {
                httpUrlOverride: void 0,
                networkPayload: void 0,
                nextSyncMs: void 0,
                queueName: n,
                skipRealtimeGateway: !1,
                workItemType: 4
            };
            if (o === !0) {
                var l = yield L(e, n);
                a.epochId = l
            }
            var s = yield h(e, n);
            return {
                httpUrlOverride: s.httpUrlOverride,
                networkPayload: a,
                nextSyncMs: void 0,
                queueName: n,
                skipRealtimeGateway: D(s),
                workItemType: r
            }
        }), V.apply(this, arguments)
    }

    function H(e, t, n) {
        return G.apply(this, arguments)
    }

    function G() {
        return G = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n) {
            var a = yield h(e, t), i = yield C(e, t), l = T(a, n, i), s = l !== 0;
            if (s) return [{
                httpUrlOverride: void 0,
                networkPayload: void 0,
                nextSyncMs: l,
                queueName: t,
                skipRealtimeGateway: !1,
                workItemType: 3
            }];
            var u = [],
                c = yield o("ReQL").toArrayAsync(o("ReQL").fromTableAscending(e.pending_tasks.index("queueNameTaskId")).getKeyRange(t)), d = c.filter(r("isNativeTask"));
            if (d.length > 0) {
                var m = yield U(e, d, t, 2, r("gkx")("4778") === !0);
                u.push(m)
            }
            var p = c.filter(function(e) {
                return !r("isNativeTask")(e)
            });
            if (p.length > 0) {
                var _ = yield U(e, p, t, 1);
                u.push(_)
            }
            return u
        }), G.apply(this, arguments)
    }

    function z(e, t, n) {
        return j.apply(this, arguments)
    }

    function j() {
        return j = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n) {
            var r = !(yield k(e, t));
            return r ? H(e, t, n) : [{
                httpUrlOverride: void 0,
                networkPayload: void 0,
                nextSyncMs: void 0,
                queueName: t,
                skipRealtimeGateway: !1,
                workItemType: 4
            }]
        }), j.apply(this, arguments)
    }

    function K(e, t) {
        return Q.apply(this, arguments)
    }

    function Q() {
        return Q = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var n = t.ignoreSoftDelay,
                a = t.queueName,
                i = yield z(e, a, n);
            return i.map(function(e) {
                var t, n, a;
                return o("LSShape").ofRecord({
                    network_payload: o("LSShape").ofRecord({
                        epoch_id: (t = e.networkPayload) == null ? void 0 : t.epochId,
                        tasks: r("LSVec").ofArray(((n = (a = e.networkPayload) == null ? void 0 : a.tasks) != null ? n : []).map(function(e) {
                            var t;
                            return o("LSShape").ofRecord({
                                failure_count: e.failureCount != null ? (s || (s = o("I64"))).of_float(e.failureCount) : void 0,
                                label: (t = e.label) != null ? t : void 0,
                                payload: e.payload,
                                queue_name: e.queueName,
                                task_id: e.taskId
                            })
                        }))
                    }),
                    next_sync_ms: e.nextSyncMs != null ? (s || (s = o("I64"))).of_float(e.nextSyncMs) : void 0,
                    queue_name: e.queueName,
                    skip_realtime_gateway: e.skipRealtimeGateway,
                    work_item_type: (u || (u = o("LSIntEnum"))).ofNumber(e.workItemType)
                })
            })
        }), Q.apply(this, arguments)
    }
    K._updateTaskIfNeeded = O, K._getHeadOfNormalQueue = h, K._lastSyncRequestTimestampForQueue = C, K._exponentialBackoffForNormalQueue = v, K._generateNewEpoch = R, K._openNewEpochForQueue = L, K._isEpochOpenForQueue = k, K._calculateDelayForNormalQueue = T, K._queueShouldSkipRealtimeGateway = D, K._isNativeTask = r("isNativeTask"), K._taskIsTimedOut = x, K._taskShouldStopBatching = $, K._buildTaskPayloadExpressionForNormalTaskWithParameters = P, K._buildTaskPayloadExpressionForValidatedNormalTask = N, K._buildTaskPayloadExpressionForUnvalidatedNormalTask = w, K._workForNormalQueueWithoutDelay = U, K._workForNormalQueueWithClosedEpoch = H, K._buildWorkForNormalQueue = z, K._buildNetworkPayloadShapeForTasks = W, K._canContinueBatchingForQueue = F, l.default = K
}), 98)
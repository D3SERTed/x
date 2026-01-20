__d("QPLUserFlow", ["ErrorMetadata", "ErrorPubSub", "QuickPerformanceLogger", "cr:1752405", "performance"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;

    function c(e, t) {
        if (t === null) return e != null ? e : null;
        var n = e != null ? e : {};
        return n.string || (n.string = {}), n.string.uf_debug_info = t, n
    }
    var d = 1024;

    function m(e) {
        var t = String(e);
        return t.length > d ? t.substring(0, d - 3) + "..." : t
    }
    var p = (function() {
            function t() {
                var t = this;
                n("cr:1752405")(), (e || (e = r("ErrorPubSub"))).unshiftListener(function(e) {
                    if (e.type === "fatal") {
                        var n = t.getActiveFlowIDs();
                        if (n.length !== 0) {
                            var o = new(r("ErrorMetadata"));
                            o.clearEntries(), n.forEach(function(n) {
                                (s || (s = r("QuickPerformanceLogger"))).forEachMarkerInstance(n, function(n, r) {
                                    t.addPoint(r, "JAVASCRIPT_ERROR_THROWN", {
                                        data: {
                                            string: {
                                                logging_source: e.loggingSource,
                                                message_format: m(e.messageFormat),
                                                type: e.type
                                            },
                                            string_array: {
                                                message_params: e.messageParams.map(m)
                                            }
                                        },
                                        instanceKey: n
                                    })
                                })
                            }), n.forEach(function(e) {
                                o.addEntry("QPL", "ACTIVE_FLOW_ID", e.toString())
                            });
                            var a = o.format();
                            e.metadata ? e.metadata = [].concat(e.metadata, a) : e.metadata = a
                        }
                    }
                })
            }
            var o = t.prototype;
            return o.start = function(t, n) {
                var e = n === void 0 ? {} : n,
                    o = e.instanceKey,
                    a = o === void 0 ? 0 : o,
                    i = e.annotations,
                    l = e.cancelExisting,
                    u = l === void 0 ? !1 : l,
                    c = e.cancelOnUnload,
                    d = c === void 0 ? !0 : c,
                    m = e.timestamp,
                    p = e.trackedForLoss,
                    _ = p === void 0 ? !0 : p,
                    f = e.joinOptions,
                    g = e.timeoutInMs,
                    h = e.onFlowTimeout,
                    y = e.qplInternalDoNotUseAbsoluteTimeOrigin,
                    C = e.enableE2ETracing,
                    b = C === void 0 ? !1 : C;
                f != null ? (s || (s = r("QuickPerformanceLogger"))).markerStartForJoin(t, f.joinId, {
                    instanceKey: a,
                    cancelExisting: u,
                    cancelOnUnload: d,
                    trackedForLoss: _,
                    type: 2,
                    qplInternalDoNotUseAbsoluteTimeOrigin: y,
                    monotonicTimestamp: m,
                    absoluteTimeOriginMs: f.absoluteTimeOriginMs,
                    sourceIsPrimary: f.sourceIsPrimary,
                    closeSession: f.closeSession,
                    unreliableSourceClockProcessId: f.unreliableSourceClockProcessId,
                    timeoutMS: g,
                    onMarkerTimeout__DoNotUse: h,
                    crashResilient: !0
                }) : (s || (s = r("QuickPerformanceLogger"))).markerStart(t, a, m, {
                    cancelExisting: u,
                    cancelOnUnload: d,
                    trackedForLoss: _,
                    type: 2,
                    qplInternalDoNotUseAbsoluteTimeOrigin: y,
                    timeoutMS: g,
                    onMarkerTimeout__DoNotUse: h,
                    enableE2ETracing: b,
                    crashResilient: !0
                }), i && (s || (s = r("QuickPerformanceLogger"))).markerAnnotate(t, i, {
                    instanceKey: a
                })
            }, o.addAlignmentPointForJoin = function(t, n, o) {
                var e = o === void 0 ? {} : o,
                    a = e.instanceKey,
                    i = e.requestId,
                    l = e.timestamp;
                (s || (s = r("QuickPerformanceLogger"))).addAlignmentPointForJoin(t, n, {
                    instanceKey: a,
                    requestId: i,
                    timestamp: l
                })
            }, o.startFromNavStart = function(t, n) {
                var e = n === void 0 ? {} : n,
                    o = e.instanceKey,
                    a = o === void 0 ? 0 : o,
                    i = e.annotations,
                    l = e.cancelExisting,
                    c = l === void 0 ? !1 : l,
                    d = e.cancelOnUnload,
                    m = d === void 0 ? !0 : d,
                    p = e.trackedForLoss,
                    _ = p === void 0 ? !0 : p,
                    f = e.joinOptions,
                    g = e.timeoutInMs,
                    h = e.onFlowTimeout,
                    y = e.qplInternalDoNotUseConvertToTimeOnServer;
                if (f != null ? (s || (s = r("QuickPerformanceLogger"))).markerStartForJoinFromNavStart(t, f.joinId, {
                        instanceKey: a,
                        cancelExisting: c,
                        cancelOnUnload: m,
                        trackedForLoss: _,
                        type: 2,
                        qplInternalDoNotUseConvertToTimeOnServer: y,
                        absoluteTimeOriginMs: f.absoluteTimeOriginMs,
                        sourceIsPrimary: f.sourceIsPrimary,
                        closeSession: f.closeSession,
                        unreliableSourceClockProcessId: f.unreliableSourceClockProcessId,
                        timeoutMS: g,
                        onMarkerTimeout__DoNotUse: h,
                        crashResilient: !0
                    }) : (s || (s = r("QuickPerformanceLogger"))).markerStartFromNavStart(t, a, {
                        cancelExisting: c,
                        cancelOnUnload: m,
                        trackedForLoss: _,
                        type: 2,
                        qplInternalDoNotUseConvertToTimeOnServer: y,
                        timeoutMS: g,
                        onMarkerTimeout__DoNotUse: h,
                        crashResilient: !0
                    }), i && (s || (s = r("QuickPerformanceLogger"))).markerAnnotate(t, i, {
                        instanceKey: a
                    }), (f == null ? void 0 : f.addAlignmentPoints) === !0) {
                    var C, b = (C = f == null ? void 0 : f.requestId) != null ? C : "default_id",
                        v = (u || (u = r("performance"))) == null ? void 0 : (u || (u = r("performance"))).timing.requestStart;
                    v != null && this.addAlignmentPointForJoin(t, 0, {
                        instanceKey: a,
                        requestId: b,
                        timestamp: v
                    });
                    var S = (u || (u = r("performance"))) == null ? void 0 : (u || (u = r("performance"))).timing.responseEnd;
                    S != null && this.addAlignmentPointForJoin(t, 3, {
                        instanceKey: a,
                        requestId: b,
                        timestamp: S
                    })
                }
            }, o.endSuccess = function(t, n) {
                var e = n === void 0 ? {} : n,
                    r = e.instanceKey,
                    o = r === void 0 ? 0 : r,
                    a = e.annotations,
                    i = e.timestamp,
                    l = e.partialCompleteForFurtherJoin,
                    s = l === void 0 ? !1 : l;
                this.$1(t, s === !0 ? 12524 : 2, o, a, i)
            }, o.endFailure = function(t, n, r) {
                var e = r === void 0 ? {} : r,
                    o = e.instanceKey,
                    a = o === void 0 ? 0 : o,
                    i = e.debugInfo,
                    l = e.annotations,
                    s = e.timestamp,
                    u = e.error;
                this.markError(t, n, {
                    debugInfo: i,
                    instanceKey: a,
                    error: u
                }), this.$1(t, 3, a, l, s)
            }, o.endValidationFailure_DO_NOT_USE = function(t, n) {
                var e = n === void 0 ? {} : n,
                    r = e.instanceKey,
                    o = r === void 0 ? 0 : r,
                    a = e.debugInfo,
                    i = e.annotations,
                    l = e.timestamp;
                this.markError(t, "validation_failed", {
                    debugInfo: a,
                    instanceKey: o
                }), this.$1(t, 7952, o, i, l)
            }, o.endTimeout = function(t, n) {
                var e = n === void 0 ? {} : n,
                    o = e.instanceKey,
                    a = o === void 0 ? 0 : o,
                    i = e.annotations,
                    l = e.timestamp,
                    u = l === void 0 ? (s || (s = r("QuickPerformanceLogger"))).currentTimestamp() : l;
                this.$1(t, 113, a, i, u)
            }, o.endCancel = function(t, n) {
                var e = n === void 0 ? {} : n,
                    r = e.instanceKey,
                    o = r === void 0 ? 0 : r,
                    a = e.cancelReason,
                    i = a === void 0 ? 4 : a,
                    l = e.annotations,
                    s = e.timestamp;
                this.$1(t, i, o, l, s)
            }, o.$1 = function(t, n, o, a, i) {
                i === void 0 && (i = (s || (s = r("QuickPerformanceLogger"))).currentTimestamp()), a && (s || (s = r("QuickPerformanceLogger"))).markerAnnotate(t, a, {
                    instanceKey: o
                }), (s || (s = r("QuickPerformanceLogger"))).markerEnd(t, n, o, i)
            }, o.addAnnotations = function(t, n, o) {
                var e = o === void 0 ? {} : o,
                    a = e.instanceKey;
                (s || (s = r("QuickPerformanceLogger"))).markerAnnotate(t, n, {
                    instanceKey: a
                })
            }, o.addPoint = function(t, n, o) {
                var e = o === void 0 ? {} : o,
                    a = e.instanceKey,
                    i = e.debugInfo,
                    l = e.data,
                    u = e.timestamp,
                    d = c(l, i != null ? i : null);
                (s || (s = r("QuickPerformanceLogger"))).markerPoint(t, n, {
                    data: d,
                    instanceKey: a,
                    timestamp: u
                })
            }, o.markError = function(t, n, o) {
                var e, a = o === void 0 ? {} : o,
                    i = a.debugInfo,
                    l = a.instanceKey,
                    u = a.error;
                (s || (s = r("QuickPerformanceLogger"))).markerAnnotate(t, babelHelpers.extends({}, this.$2(u), {
                    bool: (e = {}, e.uf_has_error = !0, e)
                }), {
                    instanceKey: l
                }), this.addPoint(t, n, {
                    debugInfo: i,
                    instanceKey: l
                })
            }, o.storeBeforeNavigation = function(t, n) {
                var e = n === void 0 ? {} : n,
                    o = e.instanceKey,
                    a = o === void 0 ? 0 : o;
                (s || (s = r("QuickPerformanceLogger"))).markerStoreBeforeNavigation(t, {
                    instanceKey: a
                })
            }, o.getActiveFlowIDs = function() {
                return (s || (s = r("QuickPerformanceLogger"))).getActiveMarkerIds({
                    type: 2
                })
            }, o.$2 = function(t) {
                var e, n;
                if (t == null) return {};
                var r = {
                    int: {},
                    string: {}
                };
                r.string.uf_error_name = t.name;
                var o = t;
                if ((o == null || (e = o.source) == null ? void 0 : e.code) != null && (r.int.uf_graphql_error_code = o == null ? void 0 : o.source.code), (o == null || (n = o.source) == null || (n = n.exception) == null ? void 0 : n.class) != null) {
                    var a;
                    r.string.uf_graphql_exception_class = o == null || (a = o.source) == null || (a = a.exception) == null ? void 0 : a.class
                }
                return r
            }, t
        })(),
        _ = new p;
    l.default = _
}), 98)
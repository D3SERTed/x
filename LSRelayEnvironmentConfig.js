__d("LSRelayEnvironmentConfig", ["ReactiveQueryExecutionNode_EXPERIMENTAL", "ReactiveQueryExecutionStore_EXPERIMENTAL", "nullthrows", "relay-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, a) {
        a === void 0 && (a = !1);
        var i = new(o("ReactiveQueryExecutionNode_EXPERIMENTAL")).Executor(new(r("ReactiveQueryExecutionStore_EXPERIMENTAL"))(t, n, a));

        function l(t, n, a, l, s, u, c, d) {
            if (t.metadata.is_ls_relay_request !== !0) return e.execute.apply(null, arguments);
            var m = {
                kind: "Request",
                operation: r("nullthrows")(t.metadata.operation),
                params: t
            };
            return o("relay-runtime").Observable.create(function(r) {
                var p = t.id == null && t.text == null;
                if (!p && d != null) {
                    var _ = d(),
                        f = _.status;
                    p = f === "available"
                }
                if (p) {
                    var g = i.execute(o("relay-runtime").createRequestDescriptor(m, n)).subscribe({
                            complete: r.complete,
                            error: r.error,
                            next: function(t) {
                                if (t.kind !== "WAITING") {
                                    var e = t.payload,
                                        n = e.extensions;
                                    n !== null && (n.is_client_only = !0), r.next(e)
                                }
                            }
                        }),
                        h = g.unsubscribe;
                    return function() {
                        h()
                    }
                }
                var y = !1;

                function C() {
                    y ? r.complete() : y = !0
                }
                var b = !1;

                function v() {
                    b || (b = !0, L(), k())
                }

                function S(e) {
                    r.error(e), v()
                }
                var R = e.execute(t, n, a, l, s, u, c).subscribe({
                        complete: C,
                        error: S,
                        next: r.next
                    }),
                    L = R.unsubscribe,
                    E = i.execute(o("relay-runtime").createRequestDescriptor(m, n)).subscribe({
                        complete: r.complete,
                        error: S,
                        next: function(t) {
                            t.kind !== "WAITING" && r.next(t.payload)
                        }
                    }),
                    k = E.unsubscribe;
                return v
            })
        }
        return {
            execute: l
        }
    }
    var s = function(t) {
        var e, n;
        if (((e = t.extensions) == null ? void 0 : e.is_ls_relay_response) !== !0) return o("relay-runtime").__internal.normalizeResponse.apply(null, arguments);
        var r = new(o("relay-runtime")).RecordSource(t.data);
        return {
            errors: [],
            fieldPayloads: [],
            followupPayloads: [],
            incrementalPlaceholders: [],
            isFinal: ((n = t.extensions) == null ? void 0 : n.is_final) === !0,
            source: r
        }
    };
    l.injectLSRelayHandler = e, l.normalizeResponse = s
}), 98)
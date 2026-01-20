__d("PolarisAPIQuery", ["PolarisAPIQueryInstanceKey", "PolarisInstajax", "PolarisPerformanceLogger", "QuickPerformanceLogger", "asyncToGeneratorRuntime", "getErrorSafe", "performanceNow", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = "/graphql/query/";

    function c(e, t, n, r) {
        return d.apply(this, arguments)
    }

    function d() {
        return d = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, a, i) {
            var l = o("PolarisAPIQueryInstanceKey").getNextInstanceKey(),
                c = JSON.stringify(n),
                d = (e || (e = r("performanceNow")))();
            (s || (s = r("QuickPerformanceLogger"))).markerStart(r("qpl")._(27471994, "1389"), l), s.markerAnnotate(r("qpl")._(27471994, "1389"), {
                string: {
                    api: t
                }
            }, {
                instanceKey: l
            });
            var m = babelHelpers.extends({}, a != null ? a : {}, {
                alwaysPassCsrfTokenToSameOrigin: !0,
                urlErrorFormatter: function(t, n) {
                    return t + "?query_hash=" + n.query_hash
                }
            });
            try {
                var p = yield o("PolarisInstajax").get_UNTYPED(u, {
                    doc_id: t,
                    variables: c
                }, m, i);
                return (s || (s = r("QuickPerformanceLogger"))).markerEnd(r("qpl")._(27471994, "1389"), 2, l), o("PolarisPerformanceLogger").logGraphQLQueryTiming(t, Math.round((e || (e = r("performanceNow")))() - d)), p
            } catch (e) {
                var _ = r("getErrorSafe")(e);
                throw _ instanceof o("PolarisInstajax").AjaxError && (s || (s = r("QuickPerformanceLogger"))).markerAnnotate(r("qpl")._(27471994, "1389"), {
                    int: {
                        status_code: _.statusCode
                    }
                }, {
                    instanceKey: l
                }), (s || (s = r("QuickPerformanceLogger"))).markerAnnotate(r("qpl")._(27471994, "1389"), {
                    string: {
                        error: _.message
                    }
                }, {
                    instanceKey: l
                }), s.markerEnd(r("qpl")._(27471994, "1389"), 3, l), _
            }
        }), d.apply(this, arguments)
    }
    l.query = c
}), 98)
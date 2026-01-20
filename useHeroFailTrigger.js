__d("useHeroFailTrigger", ["ErrorNormalizeUtils", "hero-tracing-placeholder", "interaction-tracing-metrics", "performanceNow", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = u.useCallback,
        d = u.useContext,
        m = 1e3;

    function p(e) {
        var t = e != null ? e : "";
        return t.length > m ? t.slice(0, m) + "..." : t
    }

    function _() {
        var t = d(o("hero-tracing-placeholder").HeroCurrentInteractionForLoggingContext),
            n = d(o("hero-tracing-placeholder").HeroInteractionContext.Context);
        return c(function(a) {
            var i, l, s, u, c, d = a.description,
                m = a.error,
                _ = a.interactionIDOfFailedTrace,
                y = _ === void 0 ? null : _,
                C = m == null ? void 0 : m.message;
            if ((m == null ? void 0 : m.messageFormat) != null) {
                var b = 0;
                C = m.messageFormat.replace(/%s/g, function(e) {
                    return m.messageParams != null ? m.messageParams[b++] : "unknown"
                })
            }
            var v = C == null && d == null ? "unknown" : [p(d), p(C)].filter(Boolean).join(", "),
                S = y != null ? y : (i = t.current) == null ? void 0 : i.interactionUUID;
            if (S != null) {
                var R = o("interaction-tracing-metrics").InteractionTracingMetricsCore.get(S);
                if ((R == null || (l = R.annotations.int) == null ? void 0 : l.isError) !== 1) {
                    o("interaction-tracing-metrics").InteractionTracingMetricsCore.addMetadata(S, "isError", 1), o("interaction-tracing-metrics").InteractionTracingMetricsCore.addMetadata(S, "errorComponent", v);
                    var L = [];
                    (m == null ? void 0 : m.opes_mids) != null && Array.isArray(m == null ? void 0 : m.opes_mids) && L.push.apply(L, m.opes_mids), (m == null ? void 0 : m.mids) != null && Array.isArray(m == null ? void 0 : m.mids) && L.push.apply(L, m.mids), (m == null || (s = m.source) == null ? void 0 : s.opes_mids) != null && Array.isArray(m == null || (u = m.source) == null ? void 0 : u.opes_mids) && L.push.apply(L, m.source.opes_mids), (m == null ? void 0 : m.mid) != null && typeof(m == null ? void 0 : m.mid) == "string" && L.push(m.mid), L.length > 0 && o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotationStringArray(S, "opes_mids", L), (m == null ? void 0 : m.fbtrace_id) != null && o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotation(S, "error_www_request_id", m.fbtrace_id);
                    var E = (c = m == null ? void 0 : m.errorCode) != null ? c : m == null ? void 0 : m.code;
                    E != null && o("interaction-tracing-metrics").InteractionTracingMetricsCore.addMetadata(S, "error_code", E);
                    var k = m == null ? void 0 : m.name;
                    k != null && o("interaction-tracing-metrics").InteractionTracingMetricsCore.addMetadata(S, "error_name", k);
                    var I = h(m) || g(m);
                    if (!I && typeof(m == null ? void 0 : m.is_js_error) == "boolean" && (I = m == null ? void 0 : m.is_js_error), I && (o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotationBoolean(S, "is_js_error", I), m != null && (m == null ? void 0 : m.js_normalized_error) == null)) {
                        var T = r("ErrorNormalizeUtils").normalizeError(m);
                        m.js_normalized_error = T
                    }
                    if ((m == null ? void 0 : m.js_normalized_error) != null) {
                        var D = m.js_normalized_error;
                        f(S, D)
                    }
                    var x = n.pageletStack;
                    R && o("interaction-tracing-metrics").InteractionTracingMetricsCore.addSubspan(S, "Error: " + v, "HeroTracing", R.start, (e || (e = r("performanceNow")))(), {
                        pagelet: x[x.length - 1],
                        pageletStack: x,
                        spanType: "Error"
                    })
                }
            }
        }, [n, t])
    }

    function f(e, t) {
        o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotation(e, "js_error_message_format", t.messageFormat), o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotationStringArray(e, "js_error_message_params", t.messageParams), o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotation(e, "js_error_type", t.type), t.loggingSource != null && o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotation(e, "js_error_logging_source", t.loggingSource), t.project != null && o("interaction-tracing-metrics").InteractionTracingMetricsCore.addAnnotation(e, "js_error_project", t.project)
    }

    function g(e) {
        var t, n, r = e == null ? void 0 : e.name;
        if (r === "Invariant Violation") return !0;
        var o = (t = e == null ? void 0 : e.message) != null ? t : e == null ? void 0 : e.description;
        return (n = (o == null ? void 0 : o.includes("Minified React error")) || (o == null ? void 0 : o.includes("Minified invariant"))) != null ? n : !1
    }

    function h(e) {
        try {
            var t = [EvalError, RangeError, ReferenceError, SyntaxError, TypeError, URIError];
            return t.some(function(t) {
                return e instanceof t
            })
        } catch (e) {
            return !1
        }
    }
    l.default = _
}), 98)
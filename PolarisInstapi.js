__d("PolarisInstapi", ["InstagramODS", "InteractionTracing", "PolarisAPIHelpers", "PolarisConfig", "PolarisInstajax", "QuickPerformanceLogger", "SprinkleConfig", "asyncToGeneratorRuntime", "getErrorSafe", "gkx", "logPolarisUnsafeIntResponse", "performanceNow", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["status", "statusCode"],
        s, u, c = 0;

    function d(t, a) {
        return (function() {
            var i = n("asyncToGeneratorRuntime").asyncToGenerator(function*(n, i, l) {
                var d = c++;
                try {
                    var m = o("PolarisAPIHelpers").buildAPIUrl(n, i == null ? void 0 : i.path, i == null ? void 0 : i.query),
                        p = (i == null ? void 0 : i.body) != null ? o("PolarisAPIHelpers").buildAPIBody(i.body) : void 0;
                    if (p != null && o("PolarisConfig").getCSRFToken() != null) {
                        var _ = r("SprinkleConfig").param_name;
                        p[_] = o("PolarisConfig").getSprinkleToken()
                    }(s || (s = r("QuickPerformanceLogger"))).markerStart(r("qpl")._(27474424, "192"), d), s.markerAnnotate(r("qpl")._(27474424, "192"), {
                        string: {
                            api: n,
                            method: t
                        }
                    }, {
                        instanceKey: d
                    });
                    var f = (u || (u = r("performanceNow")))(),
                        g = yield a(m, p, l == null ? void 0 : l.options, l == null ? void 0 : l.before), h = u();
                    g === null ? r("InstagramODS").incr("web.instapi.response.null") : g === void 0 && r("InstagramODS").incr("web.instapi.response.undefined"), r("gkx")("25392") && r("logPolarisUnsafeIntResponse")(t, n, g);
                    var y = g.status,
                        C = g.statusCode,
                        b = babelHelpers.objectWithoutPropertiesLoose(g, e);
                    return s.markerAnnotate(r("qpl")._(27474424, "192"), {
                        int: {
                            status_code: C
                        }
                    }, {
                        instanceKey: d
                    }), s.markerEnd(r("qpl")._(27474424, "192"), 2, d), r("InteractionTracing").getPendingInteractions().forEach(function(e) {
                        e.addSubspan(t + " " + n, "InstagramAPI", f, h, {
                            api: n,
                            method: t,
                            status_code: C
                        })
                    }), {
                        data: b,
                        status: y,
                        statusCode: C
                    }
                } catch (e) {
                    var v = r("getErrorSafe")(e);
                    throw v instanceof o("PolarisInstajax").AjaxError && (s || (s = r("QuickPerformanceLogger"))).markerAnnotate(r("qpl")._(27474424, "192"), {
                        int: {
                            status_code: v.statusCode
                        }
                    }, {
                        instanceKey: d
                    }), (s || (s = r("QuickPerformanceLogger"))).markerAnnotate(r("qpl")._(27474424, "192"), {
                        string: {
                            error: v.message
                        }
                    }, {
                        instanceKey: d
                    }), s.markerEnd(r("qpl")._(27474424, "192"), 3, d), v
                }
            });
            return function(e, t, n) {
                return i.apply(this, arguments)
            }
        })()
    }
    var m = d("GET", o("PolarisInstajax").get_UNTYPED),
        p = d("POST", o("PolarisInstajax").post_UNTYPED);
    l.createAPICall = d, l.apiGet = m, l.apiPost = p
}), 98)
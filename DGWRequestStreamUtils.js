__d("DGWRequestStreamUtils", ["Base64", "WebDriverConfig", "cr:3024", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, o, a) {
        var i = {};
        for (var l of Object.entries(e)) {
            var s = l[0],
                u = l[1];
            typeof u == "string" ? i["XRSS-" + s] = u : typeof u == "number" ? i["XRSN-" + s] = u.toString() : typeof u == "boolean" ? i["XRSB-" + s] = u.toString() : typeof u == "object" && u != null && (i["XRSO-" + s] = r("Base64").encode(JSON.stringify(u)))
        }
        if (t && (i["xrs-body"] = "true"), o != null && o.length > 0 && (i["xrs-instrumentation"] = r("Base64").encode(o)), i["XRS-Accept-Ack"] = "RSAck", a != null && a.ackTimeoutSec != null && (i["XRS-SRAck-Timeout"] = a.ackTimeoutSec.toString()), i["XRSS-http_referer"] = window.location.href, r("WebDriverConfig").isTestRunning && r("gkx")("20919")) {
            var c = n("cr:3024") == null ? void 0 : n("cr:3024").get();
            c != null && (i["XRSB-is_test"] = "true", i["XRSS-original_request_id"] = c)
        }
        return i
    }

    function s(e) {
        return Object.keys(e).reduce(function(t, n) {
            return (typeof e[n] == "string" || typeof e[n] == "boolean" || typeof e[n] == "number" || typeof e[n] == "object") && (t[n] = e[n]), t
        }, {})
    }

    function u(e) {
        if (e.response && e.response.instrumentation_data != null && e.response.instrumentation_data.length > 0) try {
            var t, n = JSON.parse(new TextDecoder("utf-8").decode(e.response.instrumentation_data));
            return {
                auxId: n.auxId,
                dfTraceId: (t = n.dataFlowTracingData) == null ? void 0 : t.traceId
            }
        } catch (e) {}
        return null
    }

    function c(e, t) {
        var n = e.headers,
            r = e.body;
        if (t.kill_body === !0 && (r = null), t.new_body != null && (r = t.new_body), t.new_headers != null) try {
            n = s(JSON.parse(t.new_headers))
        } catch (e) {}
        if (t.patch_headers != null) try {
            n = babelHelpers.extends({}, n, s(JSON.parse(t.patch_headers)))
        } catch (e) {}
        return {
            headers: n,
            body: r
        }
    }
    l.convertHeaders = e, l.cleanHeaders = s, l.getInstrumentationDataFieldsFromPayload = u, l.transformContextWithRewriteDelta = c
}), 98)
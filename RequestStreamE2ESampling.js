__d("RequestStreamE2ESampling", ["invariant", "Random", "RequestStreamE2EClientSamplingConfig", "uuidv4"], (function(t, n, r, o, a, i, l, s) {
    "use strict";

    function e(e) {
        return e == null ? !1 : e.requestId != null && typeof e.requestId == "string" && e.forceLogContext != null && typeof e.forceLogContext == "string"
    }

    function u(e, t) {
        var n = r("RequestStreamE2EClientSamplingConfig").sampleRate;
        if (n > 1 && e != null) {
            var o = r("RequestStreamE2EClientSamplingConfig").methodToSamplingMultiplier[e];
            o == 0 ? n = 0 : o != null && (n /= o)
        }
        return n == 1 ? 1 : n / t
    }

    function c(e, t, n, o) {
        var a = r("uuidv4")();
        (t.requestId == null || t.requestId === "" || typeof t.requestId != "string") && (e.requestId != null && typeof e.requestId == "string" ? t.requestId = e.requestId : t.requestId = a), t.requestId += "/_" + a.substring(0, 4), t.resumeId = "0", n != null ? t.sampleRate = n : t.sampleRate = void 0;
        var i = "";
        o != null && o.length > 0 && (i = o), i.length > 0 && (t.requestLogContext != null && t.requestLogContext.length > 0 ? t.requestLogContext += ":" : t.requestLogContext = "", t.requestLogContext += i), (e == null ? void 0 : e.method) === "Falco" && (t.clientLoggingDisabled = "Falco");
        var l = {};
        for (var s of Object.keys(t).sort()) l[s] = t[s];
        return JSON.stringify(l)
    }

    function d(t, n, o, a) {
        n && (!n.requestId.includes("/") && !n.requestId.includes("#") || s(0, 41721));
        var i = u(t.method, a != null ? a : 1);
        return r("Random").coinflip(i) ? c(t, n || {
            requestId: ""
        }, i, o) : e(n) ? c(t, n || {
            requestId: ""
        }, null, o) : ""
    }
    l.isForceLogged = e, l.getSampleRateForLogging = u, l.normalizeInstrumentationData = c, l.validateInstrumentationData = d
}), 98)
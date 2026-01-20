__d("BladeRunnerConfig", ["RTISubscriptionManagerConfig", "WebDriverConfig", "cr:3024", "gkx", "isEmpty"], (function(t, n, r, o, a, i, l) {
    var e, s = "javascript-sandbox",
        u = "OverrideServer",
        c = "www_sandbox",
        d = "www_tier",
        m = (function() {
            function t() {}
            var o = t.prototype;
            return o.patchRequestHeaders = function(o) {
                var t = {},
                    a = r("RTISubscriptionManagerConfig").bladerunner_www_sandbox,
                    i = r("RTISubscriptionManagerConfig").is_intern;
                if ((e || (e = r("isEmpty")))(r("WebDriverConfig").auxiliaryServiceInfo)) a != null && (t[s] = a);
                else {
                    var l, m = (l = r("WebDriverConfig").auxiliaryServiceInfo.BladeRunner) != null ? l : r("WebDriverConfig").auxiliaryServiceInfo["BladeRunner-sandcastle"];
                    m != null ? (typeof m.ip_address == "string" ? t[u] = m.ip_address + ":18295" : typeof m.hostname == "string" && (t[u] = m.hostname + ":18295"), typeof r("WebDriverConfig").originHost == "string" && (t[c] = "www." + r("WebDriverConfig").originHost)) : a != null && (t[s] = a)
                }
                if (i === !0 && (t[d] = "intern"), r("WebDriverConfig").isTestRunning && r("gkx")("20919")) {
                    var p = n("cr:3024") == null ? void 0 : n("cr:3024").get();
                    p != null && (t.is_test = "true", t.original_request_id = p)
                }
                r("gkx")("20929") && (t["Accept-Ack"] = "RSAck");
                for (var _ in o) t[_] = o[_];
                return t.http_referer = window.location.href, t
            }, t
        })(),
        p = new m,
        _ = p;
    l.default = _
}), 98)
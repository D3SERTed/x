__d("ApiClient", ["ApiBatcher", "ApiClientUtils", "Assert", "CORSRequest", "Log", "ObservableMixin", "QueryString", "UrlMap", "flattenObject"], function(R, L, n, r, E, a, i) {
    var e, t, o, l = [],
        s = !1,
        u = 2e3,
        m = {
            fql_query: !0,
            fql_multiquery: !0,
            friends_get: !0,
            notifications_get: !0,
            stream_get: !0,
            users_getinfo: !0
        },
        p = ["cors"],
        _ = 0,
        f = [],
        g = 0,
        h = 0,
        y, C = r("Log");

    function b(t, r, a, i) {
        var u = g !== 0 && _ >= g;
        if (u) {
            f.push(function() {
                return b(t, r, a, i)
            }), k.inform("request.queued", t, r, a);
            return
        }
        _++;
        var c = d.extends({}, o, a);
        c.pretty = c.pretty || 0, c = n("flattenObject")(c), u = {
            cors: n("CORSRequest")
        };
        var m = {},
            h = c.access_token || e;
        h && (m.access_token = h), r !== "get" && l.forEach(function(e) {
            m[e] = c[e]
        }), h = Object.keys(m), h.length > 0 && (t = n("QueryString").appendToUrl(t, m), delete c.access_token), h = p;
        for (var y = 0; y < h.length; y++) {
            var C = u[h[y]],
                v = d.extends({}, c);
            if (C.execute(t, r, v, i, {
                    withCredentials: s
                })) return
        }
        i({
            error: {
                type: "no-transport",
                message: "Could not find a usable transport for request"
            }
        })
    }

    function v(e, t, n, r, o, a, i, l) {
        if (r.transport && r.transport === "chunked" && l === !1) {
            e(i, !1);
            return
        }
        i && i.error && k.inform("request.error", t, n, r, i, Date.now() - o, a), k.inform("request.complete", t, n, r, i, Date.now() - o, a), _--, e && e(i), l = f.length > 0 && _ < g, l && (t = f.shift(), t())
    }

    function S() {
        for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
        var o = r("ApiClientUtils").parseCallDataFromArgs(t),
            a = o.uri,
            i = o.callback,
            l = o.params,
            s = l.method;
        I(a, s) && (s = "post");
        var u = a.getProtocol() && a.getDomain() ? a.setQueryData({}).toString() : r("UrlMap").resolve("graph_domain") + a.getPath(),
            d = h++;
        "_fb_domain" in l && k.setKeptQueryParams(["_fb_domain"]), k.inform("request.prepare", u, l, d), b(u, s == "get" ? "get" : "post", l, c(v, "bind", !0, null, i, a.getPath(), s, l, Date.now(), d))
    }

    function R() {
        var e;
        y || (y = new(n("ApiBatcher"))(S, t)), (e = y).scheduleBatchCall.apply(e, arguments)
    }

    function L(e, o) {
        n("Assert").isObject(e), n("Assert").isString(e.method, "method missing"), o || C.warn("No callback passed to the ApiClient");
        var a = e.method.toLowerCase().replace(".", "_");
        e.format = "json-strings", e.api_key = t, a = a in m ? "api_read" : "api", a = r("UrlMap").resolve(a) + "/restserver.php";
        var i = h++;
        o = c(v, "bind", !0, null, o, "/restserver.php", "get", e, Date.now(), i), b(a, "get", e, o)
    }

    function E(e) {
        return n("ApiBatcher").prepareBatchParams(e, l)
    }
    var k = c("Object", "assign", !1, new(n("ObservableMixin")), {
        setAccessToken: function(n) {
            e && n && e !== n && C.error("You are overriding current access token, that means some other app is expecting different access token and you will probably break things. Please consider passing access_token directly to API parameters instead of overriding the global settings."), e = n
        },
        setAccessTokenForClientID: function(r, o) {
            e && t && t !== o ? C.error("Not overriding access token since it was not initialized by your application.") : e = r
        },
        setWithCredentials: function(t) {
            s = t
        },
        getWithCredentials: function() {
            return s
        },
        getClientID: function() {
            return t
        },
        getAccessToken: function() {
            return e
        },
        setClientID: function(n) {
            t && t !== n && C.warn("Warning: Two different applications have attempted to set the client ID. Overriding the previously set client ID."), t = n
        },
        setDefaultParams: function(t) {
            o = t
        },
        getDefaultParams: function() {
            return o
        },
        setDefaultTransports: function(t) {
            p = t
        },
        setLogger: function(t) {
            C = t
        },
        setMaxConcurrentRequests: function(t) {
            g = t
        },
        setKeptQueryParams: function(t) {
            l = t
        },
        getCurrentlyExecutingRequestCount: function() {
            return _
        },
        getQueuedRequestCount: function() {
            return f.length
        },
        rest: L,
        graph: S,
        scheduleBatchCall: R,
        prepareBatchParams: E
    });

    function I(e, t) {
        return e.toString().length > u && t === "get"
    }
    a = k, i.default = a
}, 98)
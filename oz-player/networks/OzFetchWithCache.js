__d("oz-player/networks/OzFetchWithCache", ["oz-player/networks/OzFetchRequestImplementation", "oz-player/networks/withRetries", "oz-player/shims/OzMaybeNativePromise", "oz-player/utils/OzErrorUtils", "oz-player/utils/arrayBuffer2OzReadableStream", "oz-player/utils/processFetchResponse"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.config,
            n = e.url,
            a = e.http,
            i = e.overrideOzRequestImplementation,
            l = e.options,
            s = e.prefetchCache,
            u = e.mediaStreamType,
            c = e.onPerfEntryAvailable,
            d = e.dataAppendedCallback,
            m = e.dataAppendedErrorCallback,
            p = i != null ? function() {
                return i.apply(void 0, arguments)
            } : r("oz-player/networks/OzFetchRequestImplementation"),
            _ = s ? s.getCacheValue(n) : null,
            f = _,
            g = !1,
            h;
        if (f) g = !0, h = f.then(function(e) {
            if (e.initiator === "FETCH") {
                var t = e.response,
                    n = t.ok,
                    a = t.status,
                    i = t.headers;
                return !n && typeof e.response.text == "function" ? e.response.text().then(function(t) {
                    return {
                        ok: !1,
                        status: a,
                        headers: i,
                        body: t,
                        arrayBuffer: function() {
                            return e.response.arrayBuffer()
                        }
                    }
                }) : r("oz-player/utils/processFetchResponse")(e.response)
            } else if (e.initiator === "XHR_REQUEST") {
                var l = r("oz-player/utils/arrayBuffer2OzReadableStream")(e.response);
                return {
                    body: l,
                    status: 200,
                    headers: null,
                    ok: !0,
                    arrayBuffer: function() {
                        return r("oz-player/shims/OzMaybeNativePromise").resolve(e.response)
                    }
                }
            } else throw o("oz-player/utils/OzErrorUtils").createOzError({
                type: "OZ_UNEXPECTED_CACHE_INITIATOR",
                description: "Unable to handle request initiator: " + e.initiator
            })
        }).catch(function(e) {
            return p(n, a, null, null, u, c, d, m)
        });
        else {
            var y, C = (y = l == null ? void 0 : l.retryAttempts_SIDX_USE_ONLY) != null ? y : 0;
            if (C > 0) {
                var b, v = (b = l == null ? void 0 : l.retryTimeoutMs_SIDX_USE_ONLY) != null ? b : 100;
                h = r("oz-player/networks/withRetries")(function() {
                    return p(n, a, l, t, u, c, d, m)
                }, C, v)
            } else h = p(n, a, l, t, u, c, d, m)
        }
        return {
            promise: h,
            retrievedFromCache: g
        }
    }
    l.default = e
}), 98)
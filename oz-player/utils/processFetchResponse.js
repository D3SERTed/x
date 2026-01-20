__d("oz-player/utils/processFetchResponse", ["oz-player/networks/OzHTTPHeaders", "oz-player/shims/OzMaybeNativePromise", "oz-player/utils/arrayBuffer2OzReadableStream", "oz-player/utils/maybeConvertReadableStreamToOzReadableStream"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.body,
            n = e.ok,
            a = e.status,
            i = e.headers;
        return t != null ? r("oz-player/shims/OzMaybeNativePromise").resolve({
            ok: n,
            status: a,
            headers: o("oz-player/networks/OzHTTPHeaders").maybeConvertHeadersToOzHTTPHeaders(i),
            body: r("oz-player/utils/maybeConvertReadableStreamToOzReadableStream")(t),
            arrayBuffer: function() {
                return e.arrayBuffer()
            }
        }) : e.arrayBuffer().then(function(e) {
            return {
                ok: n,
                status: a,
                headers: o("oz-player/networks/OzHTTPHeaders").maybeConvertHeadersToOzHTTPHeaders(i),
                body: r("oz-player/utils/arrayBuffer2OzReadableStream")(e),
                arrayBuffer: function() {
                    return r("oz-player/shims/OzMaybeNativePromise").resolve(e)
                }
            }
        })
    }
    l.default = e
}), 98)
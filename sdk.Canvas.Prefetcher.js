__d("sdk.Canvas.Prefetcher", ["JSSDKCanvasPrefetcherConfig", "sdk.Runtime", "sdk.api"], function(u, d, n, r, m, a, i) {
    var e = {
            AUTOMATIC: 0,
            MANUAL: 1
        },
        t = (a = r("JSSDKCanvasPrefetcherConfig").excludedAppIds) != null ? a : [],
        o = e.AUTOMATIC,
        l = [];

    function s() {
        var t = {
            object: "data",
            link: "href",
            script: "src"
        };
        o == e.AUTOMATIC && Object.keys(t).forEach(function(e) {
            var n = t[e];
            c("Array", "from", !1, document.getElementsByTagName(e)).forEach(function(e) {
                e[n] && l.push(e[n])
            })
        }), l.length !== 0 && (n("sdk.api")(n("sdk.Runtime").getClientID() + "/staticresources", "post", {
            urls: c("JSON", "stringify", !1, l),
            is_https: location.protocol === "https:"
        }), l = [])
    }

    function u() {
        !n("sdk.Runtime").isEnvironment(n("sdk.Runtime").ENVIRONMENTS.CANVAS) || !n("sdk.Runtime").getClientID() || !r("JSSDKCanvasPrefetcherConfig").sampleRate || Math.random() >= 1 / r("JSSDKCanvasPrefetcherConfig").sampleRate || !r("JSSDKCanvasPrefetcherConfig").enabled || c(t, "includes", !0, n("sdk.Runtime").getClientID()) || setTimeout(s, 3e4)
    }

    function d(e) {
        o = e
    }

    function m(e) {
        l.push(e)
    }
    a = {
        COLLECT_AUTOMATIC: e.AUTOMATIC,
        COLLECT_MANUAL: e.MANUAL,
        addStaticResource: m,
        setCollectionMode: d,
        _maybeSample: u
    }, m = a, i.default = m
}, 98)
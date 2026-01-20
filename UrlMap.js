__d("UrlMap", ["invariant", "UrlMapConfig", "sdk.Runtime"], function(e, t, n, r, o, a, i, l) {
    function e(e) {
        var t = "https";
        if (e === "graph_domain") {
            var o = n("sdk.Runtime").getGraphDomain();
            o ? e = "graph_".concat(o) : e = "graph"
        }
        return e in r("UrlMapConfig") ? t + "://" + r("UrlMapConfig")[e] : (e in r("UrlMapConfig") || l(0, 2511, e), "")
    }
    i.resolve = e
}, 98)
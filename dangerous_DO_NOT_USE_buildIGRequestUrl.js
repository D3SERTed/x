__d("dangerous_DO_NOT_USE_buildIGRequestUrl", ["FBLogger", "IGServerUrls", "WebDriverConfig", "isRelativeURL"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["/logging/falco", "/ajax/bz?__d=dis", "/qp/batch_fetch_web", "/graphql/query", "/web/wwwgraphql/ig/query"];

    function s(t) {
        if (r("isRelativeURL")(t)) {
            for (var n of e)
                if (t.startsWith(n)) return o("IGServerUrls").API_WWW_INSTAGRAM + t;
            return t
        }
        return t.startsWith("https://graph.") || r("WebDriverConfig").isJestE2ETestRun || r("FBLogger")("ig_web").mustfix("URL is not a relative path and may be routing incorrectly, please update to a relative path :: %s", t), t
    }
    l.default = s
}), 98)
__d("IGServerUrls", ["Env", "ExecutionEnvironment", "WebDriverConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (function() {
            return r("WebDriverConfig").isJestE2ETestRun ? (e || (e = r("Env"))).ig_server_override ? "https://www." + (e || (e = r("Env"))).ig_server_override : "https://e2e.instagram.com" : ""
        })(),
        c = (function() {
            return (e || (e = r("Env"))).ig_server_override ? "https://i." + (e || (e = r("Env"))).ig_server_override : r("WebDriverConfig").isJestE2ETestRun ? "https://e2e.instagram.com" : "https://i.instagram.com"
        })(),
        d = (function() {
            if (r("WebDriverConfig").isJestE2ETestRun) {
                var e = location.host.replace("www", "graph");
                return "https://" + e + "/logging_client_events"
            }
            return "https://graph.instagram.com/logging_client_events"
        })();
    l.API_WWW_INSTAGRAM = u, l.API_INSTAGRAM_DO_NOT_USE_PERFORMANCE_HIT = c, l.PIGEON_LOGGER_ENDPOINT = d
}), 98)
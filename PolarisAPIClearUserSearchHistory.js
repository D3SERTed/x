__d("PolarisAPIClearUserSearchHistory", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisInstapi").apiPost("/api/v1/web/search/clear_search_history/")
    }
    l.clearUserSearchHistory = e
}), 98)
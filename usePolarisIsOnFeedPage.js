__d("usePolarisIsOnFeedPage", ["useCurrentRouteEntityKey"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "feed";

    function s() {
        var t = r("useCurrentRouteEntityKey")();
        return (t == null ? void 0 : t.entity_type) === e
    }
    l.default = s
}), 98)
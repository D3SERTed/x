__d("useCurrentRouteEntityKey", ["getCometEntityKey", "react", "useCurrentRoute"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useMemo;

    function u() {
        var e = r("useCurrentRoute")(),
            t = s(function() {
                return e ? r("getCometEntityKey")(e) : null
            }, [e]);
        return t
    }
    l.default = u
}), 98)
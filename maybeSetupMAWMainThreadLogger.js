__d("maybeSetupMAWMainThreadLogger", ["MessengerLogHistory", "cr:6999", "cr:7350", "isArmadillo", "isRegisterArmadilloOnIgEnabled"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = o("MessengerLogHistory").getInstance("client_init"),
        u = (e = n("cr:6999")) != null ? e : n("cr:7350"),
        c = function() {
            u != null && (r("isArmadillo")() || r("isRegisterArmadilloOnIgEnabled")()) && (s.debug("Starting MAW main thread logger setup..."), u.setupMainWaLogger(), s.debug("Starting MAW main thread logger setup success"))
        };
    l.maybeSetupMAWMainThreadLogger = c
}), 98)
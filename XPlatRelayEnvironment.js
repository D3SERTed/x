__d("XPlatRelayEnvironment", ["CometRelayEnvironment", "err"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        throw r("err")("RelayEnvironment is already set")
    }

    function s() {
        return r("CometRelayEnvironment")
    }
    l.setRelayEnvironment = e, l.getRelayEnvironment = s
}), 98)
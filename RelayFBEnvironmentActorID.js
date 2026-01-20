__d("RelayFBEnvironmentActorID", ["invariant", "react-relay/relay-hooks/useRelayEnvironment"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.options;
        return t != null && t.actorID != null || l(0, 47961, t == null ? "missing options" : "missing options.actorID", typeof e.configName == "string" ? e.configName : "<missing>"), typeof t.actorID == "string" || l(0, void 0), t.actorID
    }

    function s() {
        var t = n("react-relay/relay-hooks/useRelayEnvironment")();
        return e(t)
    }
    a.exports = {
        getActorID: e,
        useActorID: s
    }
}), null)
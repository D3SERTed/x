__d("LSPlatformGraphQLTransport", ["FBLogger", "I64", "LSDynamicDependencies", "LSProgramTarget", "MessengerLogHistory", "Promise", "asyncToGeneratorRuntime", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = "LSPlatformGraphQLTransport.ServerError";

    function c(e, t, n, r, o, a) {
        return d.apply(this, arguments)
    }

    function d() {
        return d = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a, i, l, c, d) {
            var m = o("MessengerLogHistory").getInstance("client_sync"),
                p = null;
            try {
                p = yield c(t, a, l, (s || (s = o("I64"))).to_int32(i), d)
            } catch (e) {
                var _ = r("FBLogger")("messenger_web");
                throw e instanceof Error && (m.error("Error sending Graphql Request. Type: " + (s || (s = o("I64"))).to_string(i) + " Message: " + (e.message != null ? e.message : "None")), _ = _.catching(e), _.debug("Relay or Graphql Server error in LSPlatformGraphqlTransport")), _.mustfixThrow(u)
            }
            var f = r("nullthrows")(p),
                g = f.dependencies,
                h = f.experiments,
                y = f.payload,
                C = f.target,
                b = r("nullthrows")(y),
                v = g == null ? (e || (e = n("Promise"))).resolve() : o("LSDynamicDependencies").downloadRelayDependencies(g),
                S = Array.from(r("LSProgramTarget").members()).find(function(e) {
                    return r("LSProgramTarget").getName(e) === C
                });
            return [v, b, h, S]
        }), d.apply(this, arguments)
    }
    l.ServerError = u, l.publish = c
}), 98)
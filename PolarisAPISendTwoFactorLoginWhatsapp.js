__d("PolarisAPISendTwoFactorLoginWhatsapp", ["CometRelay", "PolarisAPISendTwoFactorLoginWhatsappMutation.graphql", "PolarisRelayEnvironment", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e !== void 0 ? e : e = n("PolarisAPISendTwoFactorLoginWhatsappMutation.graphql");

    function c(e, t) {
        return new(s || (s = n("Promise")))(function(n, a) {
            o("CometRelay").commitMutation(r("PolarisRelayEnvironment"), {
                mutation: u,
                onCompleted: function(t, r) {
                    if (r && r.length) {
                        a(r);
                        return
                    }
                    n(t)
                },
                onError: function(t) {
                    a([t])
                },
                variables: {
                    input: {
                        identifier: t,
                        username: e
                    }
                }
            })
        })
    }
    l.sendTwoFactorLoginWhatsapp = c
}), 98)
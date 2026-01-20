__d("PolarisAPIForceStorySeen", ["CometRelay", "FBLogger", "PolarisAPIForceStorySeenMutation.graphql", "PolarisRelayEnvironment", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e !== void 0 ? e : e = n("PolarisAPIForceStorySeenMutation.graphql");

    function c(e) {
        return new(s || (s = n("Promise")))(function(t, n) {
            o("CometRelay").commitMutation(r("PolarisRelayEnvironment"), {
                mutation: u,
                onCompleted: function(r, o) {
                    if (o != null) {
                        n(o[0]);
                        return
                    }
                    t(r)
                },
                onError: function(t) {
                    return n(t)
                },
                variables: {
                    storyOwnerId: e.id
                }
            })
        }).then(function(e) {
            var t = {};
            return t
        }).catch(function(e) {
            throw r("FBLogger")("ig_web").catching(e).mustfix("unexpected"), e
        })
    }
    l.forceStorySeen = c
}), 98)
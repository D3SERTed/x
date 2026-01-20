__d("PolarisAPIReelSeen", ["CometRelay", "FBLogger", "PolarisAPIReelSeenMutation.graphql", "PolarisInstapi", "PolarisRelayEnvironment", "Promise", "justknobx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(t, a) {
        var i;
        return r("justknobx")._("995") ? new(s || (s = n("Promise")))(function(i, l) {
            var s, u, c;
            o("CometRelay").commitMutation(r("PolarisRelayEnvironment"), {
                mutation: e !== void 0 ? e : e = n("PolarisAPIReelSeenMutation.graphql"),
                onCompleted: function(t, n) {
                    if (n != null) {
                        l(n[0]);
                        return
                    }
                    i(t)
                },
                onError: function(t) {
                    return l(t)
                },
                variables: {
                    reelId: a.id,
                    reelMediaId: t.id,
                    reelMediaOwnerId: (s = t == null || (u = t.owner) == null ? void 0 : u.id) != null ? s : "",
                    reelMediaTakenAt: (c = t.postedAt) != null ? c : 0,
                    viewSeenAt: Math.floor(Date.now() / 1e3)
                }
            })
        }).then(function(e) {
            var t = {};
            return t
        }).catch(function(e) {
            throw r("FBLogger")("ig_web").catching(e).mustfix("unexpected"), e
        }) : o("PolarisInstapi").apiPost("/api/v1/stories/reel/seen", {
            body: {
                reelId: a.id,
                reelMediaId: t.id,
                reelMediaOwnerId: t == null || (i = t.owner) == null ? void 0 : i.id,
                reelMediaTakenAt: t.postedAt,
                viewSeenAt: Math.floor(Date.now() / 1e3)
            }
        }).then(function(e) {
            return e.data
        }).catch(function(e) {
            throw r("FBLogger")("ig_web").catching(e).mustfix("unexpected"), e
        })
    }
    l.reelSeen = u
}), 98)
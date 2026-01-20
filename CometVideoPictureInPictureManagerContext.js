__d("CometVideoPictureInPictureManagerContext", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).createContext,
        u = s({
            openPipPlayer: function() {},
            setController: function() {},
            setPipPortableVideoID: function() {}
        }),
        c = s({
            hasNextChainedVideo: !1,
            isPipEnabled: !1,
            setHasNextChainedVideo: function() {},
            setSkippedFromPipPlayer: function() {},
            skippedFromPipPlayer: !1
        });

    function d() {
        return !1
    }

    function m() {
        return !1
    }
    l.CometVideoPictureInPictureManagerAPIContext = u, l.CometVideoPictureInPictureManagerContext = c, l.isInPictureInPictureExp = d, l.isInPictureInPictureExpControlGroup = m
}), 98)
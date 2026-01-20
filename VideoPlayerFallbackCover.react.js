__d("VideoPlayerFallbackCover.react", ["fbt", "VideoPlayerFallbackCoverImplWithoutRetry.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.background,
            n = e.debugError,
            o = e.message,
            a = e.showDebugWithoutError,
            i = e.showLearnMoreLink,
            l = o != null ? o : s._( /*BTDS*/ "Sorry, we're having trouble playing this video.");
        return u.jsx(r("VideoPlayerFallbackCoverImplWithoutRetry.react"), {
            background: t,
            debugError: n,
            message: l,
            showDebugWithoutError: a,
            showLearnMoreLink: i
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)
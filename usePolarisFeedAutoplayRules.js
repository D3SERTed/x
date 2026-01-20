__d("usePolarisFeedAutoplayRules", ["VideoPlayerAutoplayRulesProvider", "react", "react-compiler-runtime", "usePolarisAutoplayState"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useContext,
        u = o("VideoPlayerAutoplayRulesProvider").provideAutoplayRules("polaris_feed");

    function c() {
        var e = o("react-compiler-runtime").c(2),
            t = s(o("usePolarisAutoplayState").AutoplayStateContext),
            n;
        if (e[0] !== (t == null ? void 0 : t.currentlyPlaying)) {
            var r = function(n) {
                return (t == null ? void 0 : t.currentlyPlaying) != null ? "PAUSE" : "SKIP"
            };
            n = o("VideoPlayerAutoplayRulesProvider").makeVideoPlayerAutoplayRules([].concat(u, [r])), e[0] = t == null ? void 0 : t.currentlyPlaying, e[1] = n
        } else n = e[1];
        return n
    }
    l.default = c
}), 98)
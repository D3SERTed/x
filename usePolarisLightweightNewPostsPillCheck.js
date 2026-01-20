__d("usePolarisLightweightNewPostsPillCheck", ["CometRelay", "PolarisAPICheckNewFeedPostsExist", "PolarisNewPostsPillActions", "PolarisReactRedux.react", "polarisNewPostsPillSelectors", "promiseDone", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 60;

    function s() {
        var t = o("react-compiler-runtime").c(4),
            n = o("PolarisReactRedux.react").useSelector(o("polarisNewPostsPillSelectors").checkHasNewPosts),
            a = o("PolarisReactRedux.react").useDispatch(),
            i = o("CometRelay").useRelayEnvironment(),
            l;
        return t[0] !== a || t[1] !== i || t[2] !== n ? (l = function(l) {
            if (l != null) {
                var t = Date.now();
                n === !1 && t - l > e * 1e3 && r("promiseDone")(o("PolarisAPICheckNewFeedPostsExist").checkNewFeedPostsExist(i).then(function(e) {
                    e.new_feed_posts_exist === !0 && a(o("PolarisNewPostsPillActions").setNewPostsPillVisibility(!0))
                }))
            }
        }, t[0] = a, t[1] = i, t[2] = n, t[3] = l) : l = t[3], l
    }
    l.default = s
}), 98)
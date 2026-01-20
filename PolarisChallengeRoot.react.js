__d("PolarisChallengeRoot.react", ["CAAWebLoginLoggingUtils", "CometRouteURL", "InstagramChallengeRoutes", "PolarisChallengeActions", "PolarisChallengeHelper", "PolarisChallengePage.react", "PolarisChallengeStore", "PolarisReactRedux.react", "PolarisRoutes", "WebBloksVersioningID", "react", "react-compiler-runtime", "usePolarisGetQuery", "usePolarisGetQueryResponse", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect;

    function c() {
        var e = o("react-compiler-runtime").c(9),
            t;
        if (e[0] === Symbol.for("react.memo_cache_sentinel")) {
            var n = o("CometRouteURL").getWindowURL();
            t = "", n != null && (n.startsWith(o("InstagramChallengeRoutes").TAKE_CHALLENGE_BASE_PATH) ? t = n.slice(o("InstagramChallengeRoutes").TAKE_CHALLENGE_BASE_PATH.length + 1).split("?")[0] : n.startsWith(o("PolarisRoutes").CHALLENGE_BASE_PATH) && (t = n.slice(o("PolarisRoutes").CHALLENGE_BASE_PATH.length).split("?")[0])), e[0] = t
        } else t = e[0];
        var a, i;
        e[1] === Symbol.for("react.memo_cache_sentinel") ? (a = {
            query: o("CometRouteURL").getWindowURLParams()
        }, i = {
            options: {
                appId: o("PolarisChallengeHelper").maybeGetThreadsAppId(),
                headers: {
                    "X-BLOKS-VERSION-ID": o("WebBloksVersioningID").versioningID
                }
            }
        }, e[1] = a, e[2] = i) : (a = e[1], i = e[2]);
        var l = r("usePolarisGetQuery")("/api/v1/challenge/web/" + t, a, i),
            c = r("usePolarisGetQueryResponse")(l),
            p = o("PolarisReactRedux.react").useDispatch(),
            _ = o("PolarisReactRedux.react").useSelector(m),
            f, g;
        e[3] !== p || e[4] !== c ? (f = function() {
            p(o("PolarisChallengeActions").challengePageLoaded(c))
        }, g = [p, c], e[3] = p, e[4] = c, e[5] = f, e[6] = g) : (f = e[5], g = e[6]), u(f, g);
        var h;
        if (e[7] === Symbol.for("react.memo_cache_sentinel") ? (h = [], e[7] = h) : h = e[7], u(d, h), _ == null) return null;
        var y;
        return e[8] === Symbol.for("react.memo_cache_sentinel") ? (y = s.jsx(r("PolarisChallengePage.react"), {}), e[8] = y) : y = e[8], y
    }

    function d() {
        o("CAAWebLoginLoggingUtils").logLoginRedirection("checkpoint_redirect", "checkpoint", 1)
    }

    function m(e) {
        return e.challenge.challenge
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(3),
            n = r("useStable")(_),
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = s.jsx(c, {}), t[0] = a) : a = t[0];
        var i;
        return t[1] !== n ? (i = s.jsx(o("PolarisReactRedux.react").Provider, {
            store: n,
            children: a
        }), t[1] = n, t[2] = i) : i = t[2], i
    }

    function _() {
        return o("PolarisChallengeStore").createChallengeStore()
    }
    l.default = p
}), 98)
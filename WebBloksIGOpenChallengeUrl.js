__d("WebBloksIGOpenChallengeUrl", ["InstagramChallengeRoutes", "InstagramQueryParamsHelper", "browserHistory_DO_NOT_USE", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, a, i) {
        var l = r("gkx")("6169") ? o("InstagramChallengeRoutes").TAKE_CHALLENGE_TOA_BASE_PATH : o("InstagramChallengeRoutes").TAKE_CHALLENGE_BASE_PATH;
        if (e.objectSet.navigationManager.pop(), t == null || n == null) o("browserHistory_DO_NOT_USE").redirect(l);
        else {
            var s = a != null ? a + "/" : "",
                u = l + "/" + t + "/" + n + "/" + s;
            i != null && (u = o("InstagramQueryParamsHelper").appendQueryParams(u, {
                cni: i
            })), o("browserHistory_DO_NOT_USE").redirect(u)
        }
    }
    l.default = e
}), 98)
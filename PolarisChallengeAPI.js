__d("PolarisChallengeAPI", ["PolarisChallengeHelper", "PolarisInstajax", "PolarisPasswordEncryptionLogger", "polarisConfigureUrlForIgsrvAPI"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "CHALLENGE_REDIRECTION";

    function s(e, t, n) {
        return t === void 0 && (t = {}), typeof t.body == "object" && n != null && o("PolarisPasswordEncryptionLogger").logEncryptedPayloadSend(e, t.body, n), o("PolarisInstajax").post_UNTYPED(r("polarisConfigureUrlForIgsrvAPI")(e || "/api/v1/challenge/web/action/"), t, {
            appId: o("PolarisChallengeHelper").maybeGetThreadsAppId()
        })
    }

    function u(e, t, n) {
        return t === void 0 && (t = {}), typeof t.body == "object" && n != null && o("PolarisPasswordEncryptionLogger").logEncryptedPayloadSend(e, t.body, n), o("PolarisInstajax").post_UNTYPED(r("polarisConfigureUrlForIgsrvAPI")(e || "/challenge/replay/"), t, {
            appId: o("PolarisChallengeHelper").maybeGetThreadsAppId()
        })
    }

    function c(e, t, n) {
        return t === void 0 && (t = {}), typeof t.body == "object" && n != null && o("PolarisPasswordEncryptionLogger").logEncryptedPayloadSend(e, t.body, n), o("PolarisInstajax").post_UNTYPED(r("polarisConfigureUrlForIgsrvAPI")(e || "/api/v1/challenge/web/reset/"), t, {
            appId: o("PolarisChallengeHelper").maybeGetThreadsAppId()
        })
    }

    function d(e, t, n) {
        return t === void 0 && (t = {}), typeof t.body == "object" && n != null && o("PolarisPasswordEncryptionLogger").logEncryptedPayloadSend(e, t.body, n), o("PolarisInstajax").post_UNTYPED(r("polarisConfigureUrlForIgsrvAPI")(e || "/challenge/rewind/"), t, {
            appId: o("PolarisChallengeHelper").maybeGetThreadsAppId()
        })
    }
    l.CHALLENGE_REDIRECTION = e, l.proceedChallenge = s, l.replayChallenge = u, l.resetChallenge = c, l.rewindChallenge = d
}), 98)
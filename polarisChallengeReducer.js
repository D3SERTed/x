__d("polarisChallengeReducer", ["PolarisChallengeTypes"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        challenge: null,
        requestInFlight: !1
    };

    function s(t, n) {
        t === void 0 && (t = e);
        var r = t;
        switch (n.type) {
            case "PROCEED_CHALLENGE_FAILED":
            case "REPLAY_CHALLENGE_FAILED":
            case "RESET_CHALLENGE_FAILED":
            case "REWIND_CHALLENGE_FAILED": {
                var a;
                n.challenge.type === o("PolarisChallengeTypes").UNKNOWN_CHALLENGE_ERROR ? a = babelHelpers.extends({}, r.challenge, {
                    errors: [n.challenge.message]
                }) : a = n.challenge, r = babelHelpers.extends({}, e, {
                    challenge: a,
                    lastReplayTime: r.lastReplayTime,
                    requestInFlight: !1
                });
                break
            }
            case "REPLAY_CHALLENGE_RATE_LIMITED": {
                var i = babelHelpers.extends({}, r.challenge, {
                    errors: [n.message]
                });
                r = babelHelpers.extends({}, e, {
                    challenge: i,
                    lastReplayTime: r.lastReplayTime,
                    requestInFlight: !1
                });
                break
            }
            case "CHALLENGE_PAGE_LOADED":
            case "PROCEED_CHALLENGE_SUCCEEDED":
            case "RESET_CHALLENGE_SUCCEEDED":
            case "REWIND_CHALLENGE_SUCCEEDED":
                r = babelHelpers.extends({}, e, {
                    challenge: n.challenge,
                    requestInFlight: !1
                });
                break;
            case "REPLAY_CHALLENGE_SUCCEEDED":
                r = babelHelpers.extends({}, e, {
                    challenge: n.challenge,
                    lastReplayTime: n.lastReplayTime,
                    requestInFlight: !1
                });
                break;
            case "PROCEED_CHALLENGE_ATTEMPTED":
            case "REPLAY_CHALLENGE_ATTEMPTED":
            case "RESET_CHALLENGE_ATTEMPTED":
            case "REWIND_CHALLENGE_ATTEMPTED":
                r = babelHelpers.extends({}, r, {
                    requestInFlight: !0
                });
                break
        }
        return r
    }
    l.default = s
}), 98)
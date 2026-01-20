__d("PolarisUfixIGChallengeButtonFalcoEvent", ["ChallengeButtonFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            log: function(t, n, o, a, i, l, s) {
                var e = {
                        entity_id: null,
                        event_source: "challenge",
                        event_step: "client_action",
                        session_id: t,
                        target_user_id: n
                    },
                    u = {
                        challenge_type: o,
                        render_type: a,
                        step: i,
                        user_id: n
                    };
                r("ChallengeButtonFalcoEvent").log(function() {
                    return {
                        action: l,
                        challenge: u,
                        core: e,
                        reason: s
                    }
                })
            }
        },
        s = e;
    l.default = s
}), 98)
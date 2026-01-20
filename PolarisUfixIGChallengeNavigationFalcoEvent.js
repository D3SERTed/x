__d("PolarisUfixIGChallengeNavigationFalcoEvent", ["ChallengeNavigationFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            log: function(t, n, o, a, i, l, s, u) {
                var e = {
                        entity_id: null,
                        event_source: "challenge",
                        event_step: "fetching_start",
                        session_id: t,
                        target_user_id: n
                    },
                    c = {
                        challenge_type: o,
                        render_type: a,
                        step: i,
                        user_id: n
                    };
                r("ChallengeNavigationFalcoEvent").log(function() {
                    return {
                        action: l,
                        additional_user_input: u,
                        challenge: c,
                        core: e,
                        reason: s
                    }
                })
            }
        },
        s = e;
    l.default = s
}), 98)
__d("PolarisUfixIGChallengeStartFlowFalcoEvent", ["ChallengeStartFlowFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            log: function(t, n, o, a, i) {
                var e = {
                        entity_id: null,
                        event_source: "challenge",
                        event_step: "fetching_done",
                        session_id: t,
                        target_user_id: n
                    },
                    l = {
                        challenge_type: o,
                        render_type: a,
                        step: i,
                        user_id: n
                    };
                r("ChallengeStartFlowFalcoEvent").log(function() {
                    return {
                        challenge: l,
                        core: e
                    }
                })
            }
        },
        s = e;
    l.default = s
}), 98)
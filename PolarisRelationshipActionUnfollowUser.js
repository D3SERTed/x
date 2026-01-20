__d("PolarisRelationshipActionUnfollowUser", ["PolarisConnectionsLogger", "PolarisRelationshipTypes", "PolarisSentryFeedbackActions", "PolarisSharedAPI", "QPLUserFlow", "nullthrows", "polarisLogAction", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, a) {
        return n === void 0 && (n = {}),
            function(i, l) {
                r("QPLUserFlow").addPoint(r("qpl")._(379193744, "299"), "request_started");
                var s = r("nullthrows")(l().relationships[e]),
                    u = s.followedByViewer.state === o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING,
                    c = l().users.viewerId;
                r("polarisLogAction")("unfollowUserAttempt", babelHelpers.extends({}, n, {
                    source: t
                })), i({
                    subjectUserId: e,
                    type: "UNFOLLOW_USER"
                }), o("PolarisSharedAPI").unfollowUser(e).then(function(l) {
                    r("QPLUserFlow").endSuccess(r("qpl")._(379193744, "299")), r("polarisLogAction")("unfollowUserSuccess", babelHelpers.extends({}, n, {
                        source: t
                    })), o("PolarisConnectionsLogger").logConnectionAction({
                        containerModule: t,
                        eventName: "unfollow_successful",
                        targetId: e
                    }), i({
                        subjectUserId: e,
                        type: "UNFOLLOW_SUCCEEDED",
                        viewerId: c,
                        wasFollowing: u
                    }), a != null && a()
                }, function(a) {
                    var l;
                    r("QPLUserFlow").endFailure(r("qpl")._(379193744, "299"), "request_failed"), r("polarisLogAction")("unfollowUserFailure", babelHelpers.extends({}, n, {
                        source: t
                    })), o("PolarisConnectionsLogger").logConnectionAction({
                        containerModule: t,
                        eventName: "unfollow_failed",
                        targetId: e
                    });
                    var s = ((l = a.responseObject) == null ? void 0 : l.spam) || !1;
                    if (s) {
                        var d, m, p, _, f, g, h, y = (d = a.responseObject) == null ? void 0 : d.feedback_title,
                            C = (m = a.responseObject) == null ? void 0 : m.feedback_message,
                            b = (p = a.responseObject) == null ? void 0 : p.feedback_url,
                            v = (_ = a.responseObject) == null ? void 0 : _.feedback_action,
                            S = (f = a.responseObject) == null ? void 0 : f.feedback_appeal_label,
                            R = (g = a.responseObject) == null ? void 0 : g.restriction_enrollment_data,
                            L = (h = a.responseObject) == null ? void 0 : h.enforcement_transparency_instance_identifier;
                        i(o("PolarisSentryFeedbackActions").showSentryFeedback({
                            action: v,
                            enforcement_transparency_instance_identifier: L,
                            feedback_appeal_label: S,
                            message: C,
                            restriction_enrollment_data: R,
                            source: t,
                            sourceOfAction: "unfollow_user",
                            title: y,
                            url: b
                        }))
                    }
                    i({
                        subjectUserId: e,
                        type: "UNFOLLOW_SUCCEEDED",
                        viewerId: c,
                        wasFollowing: u
                    })
                })
            }
    }
    l.unfollowUser = e
}), 98)
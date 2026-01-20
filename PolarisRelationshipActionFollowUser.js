__d("PolarisRelationshipActionFollowUser", ["PolarisGenericStrings", "PolarisSentryFeedbackActions", "PolarisSharedAPI", "QPLUserFlow", "polarisLogAction", "polarisUserSelectors", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        return n === void 0 && (n = {}),
            function(a, i) {
                r("QPLUserFlow").addPoint(r("qpl")._(379204720, "1722"), "request_started");
                var l = i().users.viewerId;
                return r("polarisLogAction")("followUserAttempt", babelHelpers.extends({}, n, {
                    source: t
                })), a({
                    subjectUserId: e,
                    type: "FOLLOW_USER"
                }), o("PolarisSharedAPI").followUser(e).then(function(s) {
                    r("QPLUserFlow").endSuccess(r("qpl")._(379204720, "1722")), r("polarisLogAction")("followUserSuccess", babelHelpers.extends({}, n, {
                        source: t
                    })), a({
                        followResult: s.result,
                        isPrivate: o("polarisUserSelectors").isPrivate(i(), e),
                        subjectUserId: e,
                        type: "FOLLOW_SUCCEEDED",
                        viewerId: l
                    })
                }, function(i) {
                    var l, s, u;
                    r("QPLUserFlow").endFailure(r("qpl")._(379204720, "1722"), "request_failed"), r("polarisLogAction")("followUserFailure", babelHelpers.extends({}, n, {
                        source: t
                    }));
                    var c = ((l = i.responseObject) == null ? void 0 : l.spam) || !1;
                    if (c) {
                        var d, m, p, _, f, g, h, y = (d = i.responseObject) == null ? void 0 : d.feedback_title,
                            C = (m = i.responseObject) == null ? void 0 : m.feedback_message,
                            b = (p = i.responseObject) == null ? void 0 : p.feedback_url,
                            v = (_ = i.responseObject) == null ? void 0 : _.feedback_action,
                            S = (f = i.responseObject) == null ? void 0 : f.feedback_appeal_label,
                            R = (g = i.responseObject) == null ? void 0 : g.restriction_enrollment_data,
                            L = (h = i.responseObject) == null ? void 0 : h.enforcement_transparency_instance_identifier;
                        a(o("PolarisSentryFeedbackActions").showSentryFeedback({
                            action: v,
                            enforcement_transparency_instance_identifier: L,
                            feedback_appeal_label: S,
                            message: C,
                            restriction_enrollment_data: R,
                            source: t,
                            sourceOfAction: "follow_user",
                            title: y,
                            url: b
                        }))
                    }
                    var E = {
                        subjectUserId: e,
                        toast: {
                            text: (s = (u = i.responseObject) == null ? void 0 : u.message) != null ? s : o("PolarisGenericStrings").FAILED_TO_LOAD_TEXT
                        },
                        type: "FOLLOW_FAILED"
                    };
                    a(E)
                })
            }
    }
    l.followUser = e
}), 98)
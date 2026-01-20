__d("PolarisSentryFeedbackActions", ["PolarisInstajax", "PolarisNavigationUtils", "PolarisReportStrings", "PolarisToastActions", "polarisLogAction"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.source,
            n = e.sourceOfAction;
        return r("polarisLogAction")("showSentryFeedbackDialog", {
            source: t,
            source_of_action: n
        }), {
            modal: e,
            type: "SENTRY_SHOW_FEEDBACK"
        }
    }

    function s() {
        return {
            type: "SENTRY_DISMISS_FEEDBACK"
        }
    }

    function u(e) {
        return function(t, n) {
            return t({
                type: "SENTRY_DISMISS_FEEDBACK"
            }), o("PolarisInstajax").post_UNTYPED("/" + e).then(function() {
                t(o("PolarisToastActions").showToast({
                    text: o("PolarisReportStrings").thankYouTitle
                }))
            })
        }
    }

    function c(e) {
        return function(t, n) {
            t({
                type: "SENTRY_DISMISS_FEEDBACK"
            }), o("PolarisNavigationUtils").openURLWithFullPageReload(e)
        }
    }

    function d(t) {
        return e({
            action: m(t.feedback_action),
            enforcement_transparency_instance_identifier: t.enforcement_transparency_instance_identifier,
            feedback_appeal_label: m(t.feedback_appeal_label),
            message: m(t.feedback_message),
            restriction_enrollment_data: m(t.restriction_enrollment_data),
            sourceOfAction: "SentryFeedbackActions",
            title: m(t.feedback_title),
            url: m(t.feedback_url)
        })
    }

    function m(e) {
        return typeof e == "string" ? e : ""
    }
    l.showSentryFeedback = e, l.dismissSentryFeedback = s, l.reportProblem = u, l.openForm = c, l.buildSentryFeedbackAction = d
}), 98)
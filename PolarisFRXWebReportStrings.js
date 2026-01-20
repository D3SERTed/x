__d("PolarisFRXWebReportStrings", ["fbt", "isStringNullOrEmpty"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._( /*BTDS*/ "We're sorry, but something went wrong. Please try again in a few minutes."),
        u = s._( /*BTDS*/ "Report"),
        c = s._( /*BTDS*/ "Submit"),
        d = s._( /*BTDS*/ "checkmark"),
        m = s._( /*BTDS*/ "We use these reports to show you less of this kind of content in the future."),
        p = s._( /*BTDS*/ "Unfollow"),
        _ = s._( /*BTDS*/ "Block"),
        f = s._( /*BTDS*/ "Get support"),
        g = s._( /*BTDS*/ "Optional"),
        h = s._( /*BTDS*/ "Let your parent know"),
        y = s._( /*BTDS*/ "Please explain what's wrong"),
        C = s._( /*BTDS*/ "Attach evidence"),
        b = s._( /*BTDS*/ "Add photos"),
        v = s._( /*BTDS*/ "Help us better understand the issues with this content."),
        S = s._( /*BTDS*/ "Please select an option."),
        R = s._( /*BTDS*/ "Report Review");

    function L(e) {
        return r("isStringNullOrEmpty")(e) ? s._( /*BTDS*/ "Block this user?") : s._( /*BTDS*/ "Block {Username of current profile}?", [s._param("Username of current profile", e)])
    }

    function E(e, t) {
        return s._( /*BTDS*/ "You\u2019re about to submit an anonymous report about {Username of current profile}\u2019s post for {Subtag of the report}.", [s._param("Username of current profile", e), s._param("Subtag of the report", t)])
    }

    function k(e) {
        var t = (e == null ? void 0 : e.charAt(0).toUpperCase()) + (e == null ? void 0 : e.slice(1));
        return s._( /*BTDS*/ "{Subtag of the report} falls under the", [s._param("Subtag of the report", t)])
    }
    var I = s._( /*BTDS*/ "You can block them directly from their profile. If you do, they won't be able to find your profile, posts or story or send you messages on Instagram. Instagram won't let them know you blocked them."),
        T = s._( /*BTDS*/ "View Profile"),
        D = s._( /*BTDS*/ "Let your parent know"),
        x = s._( /*BTDS*/ "Send"),
        $ = s._( /*BTDS*/ "Don't send");

    function P(e) {
        return r("isStringNullOrEmpty")(e) ? s._( /*BTDS*/ "We can send a notification to your guardian.") : s._( /*BTDS*/ "We can send a notification to {Username of guardian}.", [s._param("Username of guardian", e)])
    }

    function N(e, t, n) {
        var o = P(e),
            a = !r("isStringNullOrEmpty")(t),
            i = !r("isStringNullOrEmpty")(n);
        return a && i ? s._( /*BTDS*/ "{Can notify guardian text} We\u2019ll let them know that you reported \"{Reported tag title}\" from {Reported username}, but won\u2019t share other details.", [s._param("Can notify guardian text", o), s._param("Reported tag title", t), s._param("Reported username", n)]) : i ? s._( /*BTDS*/ "{Can notify guardian text} We\u2019ll let them know that you reported something from {Reported username}, but won\u2019t share other details.", [s._param("Can notify guardian text", o), s._param("Reported username", n)]) : a ? s._( /*BTDS*/ "{Can notify guardian text} We\u2019ll let them know that you reported \"{Reported tag title}\", but won\u2019t share other details.", [s._param("Can notify guardian text", o), s._param("Reported tag title", t)]) : s._( /*BTDS*/ "{Can notify guardian text} We\u2019ll let them know that a report was made, but won\u2019t share the details about who or what was involved.", [s._param("Can notify guardian text", o)])
    }
    l.DEFAULT_ERROR_MESSAGE_TEXT = e, l.DEFAULT_MODAL_HEADER_TEXT = u, l.DEFAULT_PROMPT_BUTTON_LABEL = c, l.CHECKMARK_ICON_ALT_TEXT = d, l.CONFIRMATION_MODAL_HEADER_TEXT = m, l.DEFAULT_UNFOLLOW_BUTTON_TEXT = p, l.DEFAULT_BLOCK_BUTTON_TEXT = _, l.DEFAULT_GET_SUPPORT_BUTTON_TEXT = f, l.DEFAULT_OPTIONAL_FIELD_TEXT = g, l.DEFAULT_NOTIFY_GUARDIAN_BUTTON_TEXT = h, l.IN_APP_ESCALATIONS_EXPLAIN_PROMPT_TEXT = y, l.IN_APP_ESCALATIONS_ATTACH_EVIDENCE_TEXT = C, l.IN_APP_ESCALATIONS_ADD_PHOTOS_TEXT = b, l.IN_APP_ESCALATIONS_PLEASE_EXPLAIN_ERROR_TEXT = v, l.IN_APP_ESCALATIONS_ERROR_SELECT_SUBTYPE_ERROR_TEXT = S, l.REPORT_REVIEW_TITLE = R, l.getBlockUserModalTitle = L, l.reportReviewSectionHeader = E, l.reportReviewSectionBody = k, l.BLOCK_USER_THROUGH_PROFILE_MODAL_CONTENT = I, l.VIEW_PROFILE_BUTTON_TEXT = T, l.NOTIFY_GUARDIAN_MODAL_TITLE_NO_QUESTION = D, l.SEND_BUTTON_TEXT = x, l.DONT_SEND_BUTTON_TEXT = $, l.getNotifyGuardianModalText = N
}), 226)
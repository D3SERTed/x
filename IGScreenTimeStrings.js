__d("IGScreenTimeStrings", ["fbt", "DateConsts", "polarisFormatDate"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._( /*BTDS*/ "You've reached your daily limit"),
        u = s._( /*BTDS*/ "It's time to close Instagram. You can use it again tomorrow."),
        c = s._( /*BTDS*/ "It's time to close Instagram"),
        d = s._( /*BTDS*/ "Learn more"),
        m = "https://help.instagram.com/414934160431303?ref=bsw",
        p = "https://accountscenter.instagram.com/info_and_permissions/dyi",
        _ = "/accounts/supervision",
        f = "/accounts/logout",
        g = s._( /*BTDS*/ "Time check"),
        h = s._( /*BTDS*/ "Time Check"),
        y = s._( /*BTDS*/ "You have 5 more minutes today to use Instagram."),
        C = s._( /*BTDS*/ "5 minutes until you reach your daily limit."),
        b = s._( /*BTDS*/ "You've reached the end of your allowed time today.");

    function v(e) {
        return s._( /*BTDS*/ "You've been on Instagram for {aggregated_screen_time} today. Now's a good time to close the app.", [s._param("aggregated_screen_time", K(e))])
    }

    function S() {
        return s._( /*BTDS*/ "You can send them a request on the Instagram app.")
    }
    var R = s._( /*BTDS*/ "OK"),
        L = s._( /*BTDS*/ "You're on a scheduled break"),
        E = s._( /*BTDS*/ "It's time to close Instagram"),
        k = s._( /*BTDS*/ "You're in sleep mode"),
        I = s._( /*BTDS*/ "Ready to wind down?"),
        T = s._( /*BTDS*/ "Sleep mode will start in 10 minutes."),
        D = s._( /*BTDS*/ "Sleep mode will start in 5 minutes."),
        x = s._( /*BTDS*/ "Time to wind down");

    function $(e) {
        return s._( /*BTDS*/ "You have until {start time of quiet mode} to finish using Instagram for the day.", [s._param("start time of quiet mode", j(e))])
    }
    var P = s._( /*BTDS*/ "OK"),
        N = s._( /*BTDS*/ "Settings"),
        M = s._( /*BTDS*/ "Ask for more time"),
        w = s._( /*BTDS*/ "Your request was sent."),
        A = s._( /*BTDS*/ "Request failed. Please try again later"),
        F = s._( /*BTDS*/ "More options"),
        O = s._( /*BTDS*/ "Logout"),
        B = s._( /*BTDS*/ "Go to Supervision"),
        W = s._( /*BTDS*/ "Learn more"),
        q = s._( /*BTDS*/ "Download your information");

    function U(e) {
        return s._( /*BTDS*/ "Ask for {guardian_daily_limit_extension_option} more minutes", [s._param("guardian_daily_limit_extension_option", e)])
    }
    var V = s._( /*BTDS*/ "Ask to ignore limit for today");

    function H(e, t) {
        return s._( /*BTDS*/ "Your notifications will be muted until {end}. Now's a good time to close {app_name}.", [s._param("end", j(e)), s._param("app_name", t)])
    }

    function G(e) {
        return s._( /*BTDS*/ "You can use it again after {scheduled_break_end_time}.", [s._param("scheduled_break_end_time", j(e))])
    }

    function z(e) {
        return s._( /*BTDS*/ "Your notifications will be muted until {quiet_end_time}. Now's a good time to close Instagram.", [s._param("quiet_end_time", j(e))])
    }

    function j(e) {
        var t = new Date(e);
        return r("polarisFormatDate")(t, "g:i A")
    }

    function K(e) {
        var t = Math.floor(e / o("DateConsts").SEC_PER_MIN);
        t === 0 && e > 0 && (t += 1);
        var n = Math.floor(t / o("DateConsts").MIN_PER_HOUR),
            r = t - n * o("DateConsts").MIN_PER_HOUR,
            a = J(n),
            i = Z(r);
        return n > 0 && r > 0 ? s._( /*BTDS*/ "{hour_amount} and {minute_amount}", [s._param("hour_amount", a), s._param("minute_amount", i)]) : n > 0 ? a : i
    }

    function Q(e) {
        return s._( /*BTDS*/ "{parent_username} declined your request for more time", [s._param("parent_username", e)])
    }

    function X(e, t) {
        if (t < o("DateConsts").SEC_PER_HOUR) {
            var n = t / o("DateConsts").SEC_PER_MIN;
            return s._( /*BTDS*/ "{guardian_username} gave you {minute_amount} more minutes", [s._param("guardian_username", e), s._param("minute_amount", n)])
        }
        if (t < o("DateConsts").SEC_PER_DAY) {
            var r = t / o("DateConsts").SEC_PER_HOUR;
            return s._( /*BTDS*/ {
                "*": "{guardian_username} gave you {num_additional_hours} more hours",
                "_1": "{guardian_username} gave you 1 more hour"
            }, [s._plural(r, "num_additional_hours"), s._param("guardian_username", e)])
        }
        return s._( /*BTDS*/ "{guardian_username} removed your time limit for today", [s._param("guardian_username", e)])
    }

    function Y(e) {
        return e < o("DateConsts").SEC_PER_DAY ? s._( /*BTDS*/ "You can use this time throughout the day. After that, you cannot use Instagram again until tomorrow") : s._( /*BTDS*/ "Your usual time limits will resume tomorrow.")
    }

    function J(e) {
        return e === 1 ? s._( /*BTDS*/ "{num_hours} hour", [s._param("num_hours", e)]) : s._( /*BTDS*/ "{num_hours} hours", [s._param("num_hours", e)])
    }

    function Z(e) {
        return e === 1 ? s._( /*BTDS*/ "{num_minutes} minute", [s._param("num_minutes", e)]) : s._( /*BTDS*/ "{num_minutes} minutes", [s._param("num_minutes", e)])
    }

    function ee(e, t) {
        return s._( /*BTDS*/ "{bodyText}", [s._param("bodyText", e.replace(t, ""))])
    }
    l.GUARDIAN_DAILY_LIMIT_HEADER = e, l.GUARDIAN_DAILY_LIMIT_TIME_EXTENSION_DECLINED_BODY = u, l.GUARDAIN_DAILY_LIMIT_HEADER_WITH_TIME_LIMIT_EXTENSION = c, l.GUARDIAN_DAILY_LIMIT_LEARN_MORE = d, l.GUARDIAN_DAILY_LIMIT_LEARN_MORE_URL = m, l.DOWNLOAD_YOUR_INFORMATION_URL = p, l.SUPERVISION_URL = _, l.LOGOUT_URL = f, l.GUARDIAN_DAILY_LIMIT_REMINDER_TOAST_HEADER = g, l.GUARDIAN_DAILY_LIMIT_REMINDER_TOAST_HEADER_TITLE_CASE = h, l.GUARDIAN_DAILY_LIMIT_REMINDER_TOAST_SECONDARY_MESSAGE_FOR_BLOCKING_USER = y, l.GUARDIAN_DAILY_LIMIT_REMINDER_TOAST_SECONDARY_MESSAGE_FOR_NON_BLOCKING_USER = C, l.GUARDIAN_DAILY_LIMIT_BODY_WITH_TIME_LIMIT_EXTENSION = b, l.getGuardianDailyLimitEnforcementBodyWithTimeLimitExtensionsFBT = v, l.getVirginiaFinalBodyDiv = S, l.GUARDIAN_DAILY_LIMIT_REMINDER_CTA = R, l.QUIET_TIME_HEADER = L, l.SCHEDULED_BREAK_HEADER_WITH_TIME_LIMIT_EXTENSION = E, l.SLEEP_MODE_HEADER = k, l.QUIET_TIME_REMINDER_TOAST_HEADER_NON_BLOCKING = I, l.QUIET_TIME_REMINDER_TOAST_MESSAGE_SECONDARY_NON_BLOCKING = T, l.QUIET_TIME_REMINDER_TOAST_MESSAGE_FIVE_MINUTES = D, l.QUIET_TIME_REMINDER_TOAST_HEADER_FOR_BLOCKING = x, l.getQuietTimeReminderToastSecondaryMessageForBlockingFBT = $, l.QUIET_TIME_REMINDER_CTA = P, l.SETTINGS = N, l.ASK_FOR_MORE_TIME = M, l.TIME_EXTENSION_REQUEST_SENT = w, l.TIME_EXTENSION_REQUEST_FAILED = A, l.MORE_OPTIONS = F, l.LOGOUT_MENU_ITEM = O, l.SUPERVISION_MENU_ITEM = B, l.LEARN_MORE_MENU_ITEM = W, l.DYI_MENU_ITEM = q, l.getAskForSpecificNumTimeOptionBodyFbt = U, l.ASK_FOR_MORE_TIME_OPTION_3 = V, l.getQuietTimeDismissibleBodyFBT = H, l.getQuietTimeEnforcementBodyWithTimeLimitExtensionsFBT = G, l.getQuietTimeBodyFBT = z, l.getGuardianDailyLimitTimeExtensionDeclinedHeaderFBT = Q, l.getTimeLimitExtensionApprovedHeaderFBT = X, l.getTimeLimitExtensionApprovedBodyFBT = Y, l.getWarningLabelBodyWithoutToken = ee
}), 226)
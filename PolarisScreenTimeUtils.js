__d("PolarisScreenTimeUtils", ["ix", "$InternalEnum", "DateConsts", "IGCoreImage.react", "IGScreenTimeStrings", "IgTimeSpentScreenTimeFalcoEvent", "PolarisIsLoggedIn", "PolarisRoutes", "PolarisScreenTimeEnforcementState", "WebStorage", "gkx", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = 10 * o("DateConsts").MS_PER_MIN,
        m = r("gkx")("5984") ? 5 * o("DateConsts").MS_PER_MIN : 10 * o("DateConsts").MS_PER_MIN,
        p = 10 * o("DateConsts").MS_PER_MIN,
        _ = {
            DAILY_LIMIT_EXTENSION_15: 15 * o("DateConsts").SEC_PER_MIN,
            DAILY_LIMIT_EXTENSION_30: 30 * o("DateConsts").SEC_PER_MIN,
            DAILY_LIMIT_EXTENSION_IGNOREFOR_DAY: o("DateConsts").SEC_PER_DAY
        },
        f = 1e4,
        g = {
            IG_TS_ASK_FOR_15_MORE_MINS_TAP: "ig_ts_ask_for_15_more_mins_tap",
            IG_TS_ASK_FOR_30_MORE_MINS_TAP: "ig_ts_ask_for_30_more_mins_tap",
            IG_TS_ASK_TO_IGNORE_DL_FOR_TODAY_TAP: "ig_ts_ask_to_ignore_dl_for_today_tap",
            IG_TS_BLOCKING_SCREEN_ASK_FOR_MORE_TIME_TAP: "ig_ts_blocking_screen_ask_for_more_time_tap",
            IG_TS_BLOCKING_SCREEN_ASK_FOR_MORE_TIME_WITH_SPECIFIC_TIME_EXTENSION_TAP: "ig_ts_blocking_screen_ask_for_more_time_with_specific_time_extension_tap",
            IG_TS_BLOCKING_SCREEN_DID_ENTER_BACKGROUND: "ig_ts_blocking_screen_did_enter_background",
            IG_TS_BLOCKING_SCREEN_DYI_TAP: "ig_ts_blocking_screen_dyi_tap",
            IG_TS_BLOCKING_SCREEN_GO_TO_SUPERVISION_TAP: "ig_ts_blocking_screen_go_to_supervision_tap",
            IG_TS_BLOCKING_SCREEN_IMPRESSION: "ig_ts_blocking_screen_impression",
            IG_TS_BLOCKING_SCREEN_LEARN_MORE_TAP: "ig_ts_blocking_screen_learn_more_tap",
            IG_TS_BLOCKING_SCREEN_LOGOUT_TAP: "ig_ts_blocking_screen_logout_tap",
            IG_TS_BLOCKING_SCREEN_MORE_OPTIONS_TAP: "ig_ts_blocking_screen_more_options_tap",
            IG_TS_BLOCKING_SCREEN_SETTINGS_TAP: "ig_ts_blocking_screen_settings_tap",
            IG_TS_DL_DISMISSIBLE_SCREEN_TAP: "ig_ts_dl_dismissible_screen_tap",
            IG_TS_NON_BLOCKING_SCREEN_IMPRESSION: "ig_ts_non_blocking_screen_impression",
            IG_TS_QM_DISMISSIBLE_MODAL: "ig_ts_qm_dismissible_modal",
            IG_TS_QM_DISMISSIBLE_MODAL_TAP: "ig_ts_qm_dismissible_modal_tap",
            IG_TS_REMINDER_DIALOG: "ig_ts_reminder_dialog",
            IG_TS_REMINDER_DIALOG_OK_TAP: "ig_ts_reminder_dialog_ok_tap",
            IG_TS_REMINDER_TOAST: "ig_ts_reminder_toast"
        },
        h = {
            BLOCKING_DAILY_LIMIT_NEAR: "blocking_daily_limit_near",
            CO_LATE_NIGHT_WARNING_LABEL: "co_late_night_warning_label",
            CO_RECURRING_WARNING_LABEL: "co_recurring_warning_label",
            CO_SCREEN_TIME_WARNING_LABEL: "co_screen_time_warning_label",
            GUARDIAN_DAILY_LIMIT: "guardian_daily_limit",
            GUARDIAN_DAILY_LIMIT_REMINDER: "guardian_daily_limit_near",
            NON_BLOCKING_DAILY_LIMIT_NEAR: "non_blocking_daily_limit_near",
            QUIET_TIME: "scheduled_break",
            QUIET_TIME_REMINDER: "scheduled_break_reminder",
            SLEEP_MODE: "sleep_mode",
            SLEEP_MODE_REMINDER: "sleep_mode_reminder",
            TIME_LIMIT_EXTENSION_GRANTED: "guardian_daily_limit_extension_granted",
            VA_UNSUPERVISED_BLOCKING_DAILY_LIMIT: "va_unsupervised_blocking_daily_limit"
        },
        y = {
            DAILY_LIMIT_EXTENSION_15_MINS: 15,
            DAILY_LIMIT_EXTENSION_30_MINS: 30
        },
        C = s("225234"),
        b = s("225223"),
        v = s("429406"),
        S = [o("PolarisRoutes").ACCOUNT_STATUS_PATH, o("PolarisRoutes").EMAIL_SETTINGS_PATH, o("PolarisRoutes").PUSH_PREFERENCES_PATH, o("PolarisRoutes").DATA_DOWNLOAD_REQUEST_PATH, o("PolarisRoutes").DATA_DOWNLOAD_REQUEST_PATH_CONFIRM, o("PolarisRoutes").SUPERVISION_PATH, o("PolarisRoutes").TIME_LIMIT_EXTENSION_REQUEST_PATH, o("PolarisRoutes").LOGIN_ACTIVITY_PATH, o("PolarisRoutes").EMAILS_SENT_PATH, o("PolarisRoutes").NAMETAG_LANDING_PATH],
        R = n("$InternalEnum").Mirrored(["SETTINGS", "ASK_FOR_MORE_TIME", "MORE_OPTIONS", "ASK_FOR_MORE_TIME_WITH_SPECIFIC_TIME_EXTENSION"]),
        L = n("$InternalEnum").Mirrored(["MORE_OPTIONS", "DL_DISMISS_SCREEN"]);

    function E(e) {
        return k(e) - e
    }

    function k(e) {
        var t = new Date(e);
        return t.setHours(0), t.setMinutes(0), t.setSeconds(0), t.setDate(t.getDate() + 1), t.getTime()
    }

    function I(e, t) {
        return o("PolarisIsLoggedIn").isLoggedIn() && T(Date.now(), e, t)
    }

    function T(e, t, n) {
        return n !== r("PolarisScreenTimeEnforcementState").GUARDIAN_DAILY_LIMIT && n !== r("PolarisScreenTimeEnforcementState").QUIET_TIME ? !1 : t <= e
    }

    function D(e) {
        var t = e.getPath(),
            n = /\/accounts\/supervision.*/;
        return S.includes(e.getPath()) || t.match(n) != null || t.match(/\/download\/confirm\/.*/) != null
    }

    function x(e, t) {
        r("IgTimeSpentScreenTimeFalcoEvent").log(function() {
            var n = t.length,
                r = 0;
            return n > 0 && (r = t[n - 1]), {
                action: e,
                usage_seconds: r,
                weekly_screen_time: t
            }
        })
    }

    function $(t) {
        var n = (e || (e = r("WebStorage"))).getSessionStorage();
        if (n == null) return !1;
        var o = N(t);
        return n.getItem(o) !== null
    }

    function P(t) {
        var n = (e || (e = r("WebStorage"))).getSessionStorage();
        if (n != null) {
            var o = N(t);
            n.setItem(o, "true")
        }
    }

    function N(e) {
        var t = "1";
        return "has_user_dismissed_daily_screen_time_limit_on_" + t + (e != null ? e : "null") + new Date(Date.now()).toLocaleDateString()
    }

    function M(t, n, o) {
        var a = (e || (e = r("WebStorage"))).getSessionStorage();
        if (a == null) return !1;
        var i = A(t, n, o);
        return a.getItem(i) !== null
    }

    function w(t, n, o) {
        var a = (e || (e = r("WebStorage"))).getSessionStorage();
        if (a != null) {
            var i = A(t, n, o);
            a.setItem(i, "true")
        }
    }

    function A(e, t, n) {
        var r = "1";
        return "has_user_dismissed_quiet_screen_time_limit_on_" + r + (e != null ? e : "null") + t + n
    }
    var F = c.jsx(r("IGCoreImage.react"), {
        alt: o("IGScreenTimeStrings").GUARDIAN_DAILY_LIMIT_HEADER,
        src: {
            light: s("421157")
        }
    });
    l.SCREEN_TIME_UPLOAD_INTERVAL_LENGTH = d, l.GUARDIAN_DAILY_LIMIT_REMINDER_TIME = m, l.QUIET_TIME_REMINDER_TIME = p, l.DAILY_LIMIT_EXTENSION_IN_SECONDS = _, l.SHOW_TOAST_DURATION_MS = f, l.TIME_SPENT_ACTIONS = g, l.TIME_SPENT_REMINDER_TYPES = h, l.EnforcementScreenDailyLimitTimeExtensionMinutes = y, l.ENFORCEMENT_SCREEN_IMAGE_URL = C, l.ENFORCEMENT_SCREEN_IMAGE_URL_LIGHT = b, l.SLEEP_MODE_IMAGE_ASSET = v, l.EnforcementScreenButtonTypeEnum = R, l.EnforcementScreenTopRightButtonTypeEnum = L, l.getTimeRemainingToMidnight = E, l.getMidnightTomorrowTimestamp = k, l.shouldShowDailyLimitEnforcementScreen = I, l.isDailyLimitEnforcementActive = T, l.isURIExcludedFromDailyLimitEnforcement = D, l.logTimeSpentScreenTimeEvent = x, l.getHasUserDismissedScreenDailyLimitNonBlockingToday = $, l.setStorageUserDismissedScreenTimeLimitNonBlockingToday = P, l.getHasUserDismissedScreenQuietTimeNonBlocking = M, l.setStorageUserDismissedScreenQuietTimeNonBlocking = w, l.GDL_ENFORCEMENT_SCREEN_HEADER_IMG = F
}), 98)
__d("useIsFullscreenTimeToolsScreenActive", ["PolarisReactRedux.react", "PolarisScreenTimeEnforcementState", "PolarisScreenTimeUtils", "URI", "polarisScreenTimeReducer"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        var t, n = (t = o("PolarisReactRedux.react").useSelector(c)) != null ? t : o("polarisScreenTimeReducer").INITIAL_STATE.activeScreenTimeReminderType,
            a = o("PolarisScreenTimeUtils").isURIExcludedFromDailyLimitEnforcement(new(e || (e = r("URI")))(window.location.href)),
            i = o("PolarisReactRedux.react").useSelector(u);
        if (a) return !1;
        switch (n) {
            case r("PolarisScreenTimeEnforcementState").GUARDIAN_DAILY_LIMIT:
                return !0;
            case r("PolarisScreenTimeEnforcementState").QUIET_TIME:
                return !i;
            case r("PolarisScreenTimeEnforcementState").QUIET_TIME_REMINDER:
            case r("PolarisScreenTimeEnforcementState").GUARDIAN_DAILY_LIMIT_REMINDER:
            case r("PolarisScreenTimeEnforcementState").EXTENSION_APPROVED_MODAL:
            case r("PolarisScreenTimeEnforcementState").CO_SCREEN_TIME_WARNING_LABEL:
            case r("PolarisScreenTimeEnforcementState").CO_LATE_NIGHT_WARNING_LABEL:
            case r("PolarisScreenTimeEnforcementState").CO_RECURRING_WARNING_LABEL:
            case r("PolarisScreenTimeEnforcementState").NONE:
                return !1
        }
    }

    function u(e) {
        var t;
        return (t = e.screenTime) == null ? void 0 : t.isEnforcementNonBlocking
    }

    function c(e) {
        var t;
        return (t = e.screenTime) == null ? void 0 : t.activeScreenTimeReminderType
    }
    l.default = s
}), 98)
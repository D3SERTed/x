__d("useIsDailyLimitEnforcementScreenActive", ["PolarisReactRedux.react", "PolarisScreenTimeUtils", "polarisScreenTimeReducer", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e, t, n = o("react-compiler-runtime").c(3),
            r = (e = o("PolarisReactRedux.react").useSelector(u)) != null ? e : o("polarisScreenTimeReducer").INITIAL_STATE.expectedScreenTimeReminderTimestamp,
            a = (t = o("PolarisReactRedux.react").useSelector(s)) != null ? t : o("polarisScreenTimeReducer").INITIAL_STATE.upcomingScreenTimeReminderType,
            i;
        return n[0] !== r || n[1] !== a ? (i = o("PolarisScreenTimeUtils").shouldShowDailyLimitEnforcementScreen(r, a), n[0] = r, n[1] = a, n[2] = i) : i = n[2], i
    }

    function s(e) {
        var t;
        return (t = e.screenTime) == null ? void 0 : t.upcomingScreenTimeReminderType
    }

    function u(e) {
        var t;
        return (t = e.screenTime) == null ? void 0 : t.expectedScreenTimeReminderTimestamp
    }
    l.default = e
}), 98)
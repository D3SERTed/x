__d("useShowDailyLimitEnforcementScreenByURL", ["PolarisReactRedux.react", "PolarisScreenTimeUtils", "URI", "polarisScreenTimeReducer", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        var t, n, a = o("react-compiler-runtime").c(4),
            i = (t = o("PolarisReactRedux.react").useSelector(c)) != null ? t : o("polarisScreenTimeReducer").INITIAL_STATE.expectedScreenTimeReminderTimestamp,
            l = (n = o("PolarisReactRedux.react").useSelector(u)) != null ? n : o("polarisScreenTimeReducer").INITIAL_STATE.upcomingScreenTimeReminderType,
            s;
        a[0] !== i || a[1] !== l ? (s = o("PolarisScreenTimeUtils").shouldShowDailyLimitEnforcementScreen(i, l), a[0] = i, a[1] = l, a[2] = s) : s = a[2];
        var d = s,
            m;
        a[3] === Symbol.for("react.memo_cache_sentinel") ? (m = o("PolarisScreenTimeUtils").isURIExcludedFromDailyLimitEnforcement(new(e || (e = r("URI")))(window.location.href)), a[3] = m) : m = a[3];
        var p = m;
        return d && !p
    }

    function u(e) {
        var t;
        return (t = e.screenTime) == null ? void 0 : t.upcomingScreenTimeReminderType
    }

    function c(e) {
        var t;
        return (t = e.screenTime) == null ? void 0 : t.expectedScreenTimeReminderTimestamp
    }
    l.default = s
}), 98)
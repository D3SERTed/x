__d("polarisScreenTimeReducer", ["PolarisScreenTimeEnforcementState"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        activeScreenTimeReminderType: r("PolarisScreenTimeEnforcementState").NONE,
        aggregateScreenTimeTodayInSeconds: 0,
        dailyLimitInSeconds: 0,
        expectedScreenTimeReminderTimestamp: 0,
        isEnforcementNonBlocking: !1,
        latestTimeLimitExtensionRequest: null,
        screenTimeIntervalStartTimestamp: 0,
        screenTimeReminderEndTimestamp: 0,
        upcomingScreenTimeReminderType: r("PolarisScreenTimeEnforcementState").NONE
    };

    function s(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "UPDATE_AGGREGATE_SCREEN_TIME":
                return babelHelpers.extends({}, t, {
                    aggregateScreenTimeTodayInSeconds: n.aggregateScreenTimeTodayInSeconds,
                    dailyLimitInSeconds: n.dailyLimitInSeconds,
                    expectedScreenTimeReminderTimestamp: n.expectedScreenTimeReminderTimestamp,
                    isEnforcementNonBlocking: n.isEnforcementNonBlocking,
                    latestTimeLimitExtensionRequest: n.latestTimeLimitExtensionRequest,
                    screenTimeIntervalStartTimestamp: n.screenTimeIntervalStartTimestamp,
                    screenTimeReminderEndTimestamp: n.screenTimeReminderEndTimestamp,
                    upcomingScreenTimeReminderType: n.upcomingScreenTimeReminderType
                });
            case "UPDATE_ACTIVE_AGGREGATE_SCREEN_TIME":
                return babelHelpers.extends({}, t, {
                    activeScreenTimeReminderType: n.activeScreenTimeReminderType
                });
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.screenTimeReducer = s
}), 98)
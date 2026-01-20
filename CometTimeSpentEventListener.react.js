__d("CometTimeSpentEventListener.react", ["CometTimeSpentBitArrayLoggerUpdater", "useGlobalEventListener"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e, t;
        return (t = r("useGlobalEventListener"))("click", (e = o("CometTimeSpentBitArrayLoggerUpdater")).updateTimeSpentArrayWithCurrentTimestamp, e.LISTENER_OPTIONS), t("focus", e.updateTimeSpentArrayWithCurrentTimestamp, e.LISTENER_OPTIONS), t("keydown", e.updateTimeSpentArrayWithCurrentTimestamp, e.LISTENER_OPTIONS), t("mousemove", e.updateTimeSpentArrayThrottled, e.LISTENER_OPTIONS), t("scroll", e.updateTimeSpentArrayThrottled, e.LISTENER_OPTIONS), null
    }
    l.default = e
}), 98)
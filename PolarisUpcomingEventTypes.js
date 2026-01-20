__d("PolarisUpcomingEventTypes", ["nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t;
        return {
            endTime: e.end_time,
            eventId: (t = r("nullthrows"))(e.id),
            reminderEnabled: t(e.reminder_enabled),
            startTime: t(e.start_time),
            title: t(e.title)
        }
    }
    l.getUpcomingEventFromUpcomingEventDict = e
}), 98)
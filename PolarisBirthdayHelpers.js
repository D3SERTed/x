__d("PolarisBirthdayHelpers", ["InstagramWebAgeCollectionFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, o, a) {
        var i = n != null ? n.year.toString() + "-" + n.month.toString().padStart(2, "0") + "-" + n.day.toString().padStart(2, "0") : "";
        r("InstagramWebAgeCollectionFalcoEvent").log(function() {
            return {
                collected_birthday: i,
                endpoint: t,
                exception_message: o,
                exception_trace: a,
                step: e
            }
        })
    }
    l.logBirthdayAction = e
}), 98)
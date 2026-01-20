__d("IGD30DayAgoTimestampMs.relayprovider", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = 2592e6,
        l = new Date().getTime(),
        s = l - e,
        u = {
            get: function() {
                return s.toString()
            }
        };
    i.default = u
}), 66)
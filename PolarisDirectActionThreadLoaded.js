__d("PolarisDirectActionThreadLoaded", ["polarisNormalizeDirectThreads"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = r("polarisNormalizeDirectThreads")([e]);
        return {
            messages: t.entities.items,
            threads: t.entities.threads,
            type: "DIRECT_THREAD_LOADED",
            users: t.entities.users
        }
    }
    l.threadLoaded = e
}), 98)
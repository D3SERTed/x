__d("LSDatabaseAfterInitSyncSingleton", ["Deferred", "PromiseAnnotate"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = new(r("Deferred")),
        u = function(t) {
            t.then(function(e) {
                return s.resolve(e)
            })
        },
        c = (e || (e = o("PromiseAnnotate"))).setDisplayName(s.getPromise(), "LSDatabaseSingletonAfterInitSync"),
        d = function() {
            return s.isSettled()
        };
    l.resolveInitSync = u, l.LSDatabaseAfterInitSyncSingleton = c, l.isInitSyncResolved = d
}), 98)
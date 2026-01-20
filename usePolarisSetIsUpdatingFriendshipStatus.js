__d("usePolarisSetIsUpdatingFriendshipStatus", ["CometRelay", "polarisGetXDTUserDict", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u() {
        var e = o("react-compiler-runtime").c(2),
            t = o("CometRelay").useRelayEnvironment(),
            n;
        return e[0] !== t ? (n = function(n, a) {
            o("CometRelay").commitLocalUpdate(t, function(e) {
                var t = r("polarisGetXDTUserDict")(e, n);
                t == null || t.setValue(a, "is_updating_friendship_status")
            })
        }, e[0] = t, e[1] = n) : n = e[1], n
    }
    l.default = u
}), 98)
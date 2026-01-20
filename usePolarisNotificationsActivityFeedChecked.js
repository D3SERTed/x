__d("usePolarisNotificationsActivityFeedChecked", ["CometRelay", "PolarisConfig", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u() {
        var e = o("react-compiler-runtime").c(2),
            t = o("CometRelay").useRelayEnvironment(),
            n;
        return e[0] !== t ? (n = function() {
            o("CometRelay").commitLocalUpdate(t, c)
        }, e[0] = t, e[1] = n) : n = e[1], n
    }

    function c(e) {
        var t = e.getRoot().getLinkedRecord("xdt_notification_badge", {
                device_id: o("PolarisConfig").getDeviceId()
            }),
            n = t == null ? void 0 : t.getLinkedRecord("badge_count");
        n == null || n.setValue(0, "total_count")
    }
    l.default = u
}), 98)
__d("usePolarisNotificationsNavItemQuery", ["CometRelay", "PolarisConfig", "usePolarisNotificationsNavItemQuery.graphql"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        var t = o("CometRelay").useLazyLoadQuery(e !== void 0 ? e : e = n("usePolarisNotificationsNavItemQuery.graphql"), {
            device_id: o("PolarisConfig").getDeviceId()
        });
        return t
    }
    var u = s;
    l.default = u
}), 98)
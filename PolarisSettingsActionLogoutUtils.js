__d("PolarisSettingsActionLogoutUtils", ["CometRelay", "PolarisDismissEntry", "PolarisRelayEnvironment", "PolarisSettingsActionLogoutUtilsMutation.graphql"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t) {
        o("PolarisDismissEntry").removeDismissEntry(o("PolarisDismissEntry").CAA_SPI_DIALOG_TYPE), o("CometRelay").commitMutation(r("PolarisRelayEnvironment"), {
            mutation: e !== void 0 ? e : e = n("PolarisSettingsActionLogoutUtilsMutation.graphql"),
            variables: {
                userId: t
            }
        })
    }
    l.doFetaLogout = s
}), 98)
__d("polarisSendLogoutRequest", ["CAAmWebQEHelper", "PolarisConfig", "PolarisDismissEntry", "PolarisLoginLogger", "PolarisNavigationUtils", "PolarisUA", "nullthrows", "polarisSendLogoutRequestFeta", "polarisSupportsCredentialManagement"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        r("polarisSupportsCredentialManagement")() && (navigator.credentials.preventSilentAccess ? navigator.credentials.preventSilentAccess() : navigator.credentials.requireUserMediation && navigator.credentials.requireUserMediation())
    }

    function s(t) {
        if (t === void 0 && (t = null), o("PolarisUA").isIgCarbon()) {
            o("PolarisNavigationUtils").openURLWithFullPageReload("instagram://logout");
            return
        }
        o("CAAmWebQEHelper").isCAAMweb() && o("PolarisDismissEntry").removeDismissEntry(o("PolarisDismissEntry").CAA_SPI_DIALOG_TYPE), o("polarisSendLogoutRequestFeta").fetaRemoveDismissEntry(), o("PolarisLoginLogger").logLoginEvent({
            event_name: "logout_success",
            login_source: t
        });
        var n = document.createElement("form");
        n.setAttribute("action", "/accounts/logout/"), n.setAttribute("method", "post");
        var a = document.createElement("input");
        a.setAttribute("type", "hidden"), a.setAttribute("name", "csrfmiddlewaretoken"), a.setAttribute("value", o("PolarisConfig").getCSRFToken()), n.appendChild(a), e(), r("nullthrows")(document.body).appendChild(n), n.submit()
    }
    l.resetCredentialManager = e, l.sendLogoutRequest = s
}), 98)
__d("usePolarisLoggedOutDialogOnOpenCloseHandlers", ["PolarisConfig", "PolarisConsentQEHelpers", "PolarisLoggedOutCtaDismissLogger", "PolarisLoggedOutUtils", "PolarisLoginQPL", "PolarisNavigationActions", "PolarisReactRedux.react", "PolarisUpsellActions", "react", "react-compiler-runtime", "shouldUsePolarisDismissBasedDesktopLandingDialog", "useCurrentRoute", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e) {
        var t = o("react-compiler-runtime").c(11),
            n = e === void 0 ? !1 : e,
            a = o("PolarisReactRedux.react").useDispatch(),
            i = r("usePolarisPageID")(),
            l = r("useCurrentRoute")(),
            s;
        t[0] !== (l == null ? void 0 : l.url) || t[1] !== a || t[2] !== n ? (s = function(t) {
            var e = t.contentReportingLink,
                i = t.nextUrl,
                s = t.source;
            a(o("PolarisNavigationActions").loginDialogOpened(s, i != null ? i : l == null ? void 0 : l.url, e)), n && (r("PolarisLoginQPL").start(), r("PolarisLoginQPL").setIsModal(!0))
        }, t[0] = l == null ? void 0 : l.url, t[1] = a, t[2] = n, t[3] = s) : s = t[3], l == null || l.url;
        var u = s,
            c;
        t[4] !== a || t[5] !== n || t[6] !== i ? (c = function() {
            n && r("PolarisLoginQPL").endCancelCloseLoginModal(), r("shouldUsePolarisDismissBasedDesktopLandingDialog")() && o("PolarisLoggedOutUtils").setLoggedOutCTADismissed(), o("PolarisConfig").isMsiteLoggedOutUserFromServer() && (a(o("PolarisUpsellActions").dismissLoggedOutHalfSheet()), o("PolarisLoggedOutCtaDismissLogger").logLoggedOutCtaDismissEvent("dialog", i), o("PolarisConsentQEHelpers").shouldShowIPFingerPrintingDisclosure() && a({
                type: "IP_FINGERPRINTING_DISMISSED"
            })), a(o("PolarisNavigationActions").loginDialogClosed())
        }, t[4] = a, t[5] = n, t[6] = i, t[7] = c) : c = t[7];
        var d = c,
            m;
        return t[8] !== d || t[9] !== u ? (m = [u, d], t[8] = d, t[9] = u, t[10] = m) : m = t[10], m
    }
    l.default = u
}), 98)
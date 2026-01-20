__d("usePolarisLoggedOutDialogV2Text", ["PolarisLoggedOutDesktopLandingDialogV2Text", "PolarisLoggedOutFeatureWallV2Text", "PolarisLoggedOutIntentDialogV2Text", "PolarisLoggedOutMWebLandingDialogV2Text", "react-compiler-runtime", "useCurrentRoute", "usePolarisFBConnectedUser", "usePolarisLoggedInFBUserForDialogs", "usePolarisOneTapLoginInfo", "usePolarisOneTapLoginInfoSSRSafe", "usePolarisPageID", "usePolarisShellProps"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, a, i, l, s, u, c) {
        var d = o("react-compiler-runtime").c(41),
            m = r("usePolarisFBConnectedUser")(),
            p = r("usePolarisLoggedInFBUserForDialogs")(),
            _ = r("usePolarisPageID")(),
            f = r("useCurrentRoute")(),
            g = r("usePolarisShellProps")(),
            h = g.isSeoClxEnabled,
            y = g.seoPostPageLandingDialogContentVariant,
            C = null,
            b = null,
            v = null;
        e: switch (n) {
            case "landing_page_mweb": {
                var S;
                d[0] !== _ || d[1] !== i || d[2] !== m || d[3] !== h || d[4] !== t || d[5] !== p || d[6] !== s || d[7] !== e || d[8] !== f || d[9] !== y || d[10] !== l || d[11] !== u ? (S = o("PolarisLoggedOutMWebLandingDialogV2Text").getMWebLandingDialogText({
                    currentPage: _,
                    currentPostId: i,
                    fbConnectedUser: m,
                    isSeoClxEnabled: h,
                    locationName: t,
                    loggedInFBUser: p,
                    oneTapLoginUser: s,
                    pageOwner: e,
                    route: f,
                    seoPostPageLandingDialogContentVariant: y,
                    sharerInformation: l,
                    variantShownV2: u
                }), d[0] = _, d[1] = i, d[2] = m, d[3] = h, d[4] = t, d[5] = p, d[6] = s, d[7] = e, d[8] = f, d[9] = y, d[10] = l, d[11] = u, d[12] = S) : S = d[12];
                var R = S;
                C = R.bodyText, b = R.headerText, v = R.trigger;
                break e
            }
            case "landing_page_desktop": {
                var L;
                d[13] !== _ || d[14] !== i || d[15] !== m || d[16] !== t || d[17] !== p || d[18] !== s || d[19] !== e || d[20] !== f || d[21] !== l ? (L = o("PolarisLoggedOutDesktopLandingDialogV2Text").getDesktopLandingDialogText({
                    currentPage: _,
                    currentPostId: i,
                    fbConnectedUser: m,
                    locationName: t,
                    loggedInFBUser: p,
                    oneTapLoginUser: s,
                    pageOwner: e,
                    route: f,
                    sharerInformation: l
                }), d[13] = _, d[14] = i, d[15] = m, d[16] = t, d[17] = p, d[18] = s, d[19] = e, d[20] = f, d[21] = l, d[22] = L) : L = d[22];
                var E = L;
                C = E.bodyText, b = E.headerText;
                break e
            }
            case "intent_dialog": {
                var k;
                d[23] !== c || d[24] !== m || d[25] !== a || d[26] !== p || d[27] !== s || d[28] !== e || d[29] !== u ? (k = o("PolarisLoggedOutIntentDialogV2Text").getIntentDialogText({
                    customData: c,
                    fbConnectedUser: m,
                    intentSource: a,
                    loggedInFBUser: p,
                    oneTapLoginUser: s,
                    pageOwner: e,
                    variantShownV2: u
                }), d[23] = c, d[24] = m, d[25] = a, d[26] = p, d[27] = s, d[28] = e, d[29] = u, d[30] = k) : k = d[30];
                var I = k;
                C = I.bodyText, b = I.headerText;
                break e
            }
            case "feature_wall": {
                var T;
                d[31] !== m || d[32] !== a || d[33] !== p || d[34] !== s || d[35] !== e ? (T = o("PolarisLoggedOutFeatureWallV2Text").getFeatureWallDialogText({
                    fbConnectedUser: m,
                    intentSource: a,
                    loggedInFBUser: p,
                    oneTapLoginUser: s,
                    pageOwner: e
                }), d[31] = m, d[32] = a, d[33] = p, d[34] = s, d[35] = e, d[36] = T) : T = d[36];
                var D = T;
                C = D.bodyText, b = D.headerText
            }
        }
        var x;
        return d[37] !== C || d[38] !== b || d[39] !== v ? (x = {
            bodyText: C,
            headerText: b,
            trigger: v
        }, d[37] = C, d[38] = b, d[39] = v, d[40] = x) : x = d[40], x
    }

    function s(t, n, o, a, i, l, s, u) {
        var c = r("usePolarisOneTapLoginInfo")();
        return e(t, n, o, a, i, l, c, s, u)
    }

    function u(t, n, o, a, i, l) {
        var s = r("usePolarisOneTapLoginInfoSSRSafe")();
        return e(t, n, o, a, i, l, s)
    }
    l.usePolarisLoggedOutDialogV2Text = s, l.usePolarisLoggedOutDialogV2TextSSRSafe = u
}), 98)
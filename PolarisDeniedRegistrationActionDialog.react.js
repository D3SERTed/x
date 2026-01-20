__d("PolarisDeniedRegistrationActionDialog.react", ["fbt", "IGCoreDialog.react", "PolarisNavigationUtils", "PolarisReactRedux.react", "PolarisSignupActions", "PolarisUA", "polarisGetAppPlatform", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = s._( /*BTDS*/ "New accounts can only be created on phones"),
        d = s._( /*BTDS*/ "To create an account, open the Instagram app on a phone. If you have an existing account, you can log in."),
        m = s._( /*BTDS*/ "Go to the Instagram app to create an account"),
        p = s._( /*BTDS*/ "In response to a new law in your area, an account can\u2019t be created here. You can create your account by going to the Instagram app. If you already have an account, you can log in."),
        _ = "https://apps.apple.com/us/app/instagram/id389801252",
        f = "https://play.google.com/store/apps/details?id=com.instagram.android";

    function g(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.shouldRedirectToHomePage,
            r = n === void 0 ? !1 : n,
            a = o("PolarisReactRedux.react").useDispatch(),
            i;
        return t[0] !== a || t[1] !== r ? (i = o("PolarisUA").isMobile() ? u.jsxs(o("IGCoreDialog.react").IGCoreDialog, {
            body: p,
            title: m,
            children: [u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                color: "ig-primary-button",
                onClick: h,
                children: s._( /*BTDS*/ "Go to the Instagram app")
            }), u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                color: "ig-secondary-button",
                onClick: function() {
                    a(o("PolarisSignupActions").setDismissRegulatoryConsentModal()), r && o("PolarisNavigationUtils").openURLWithFullPageReload("/")
                },
                children: s._( /*BTDS*/ "Close")
            })]
        }) : u.jsx(o("IGCoreDialog.react").IGCoreDialog, {
            body: d,
            title: c,
            children: u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                color: "ig-primary-button",
                onClick: function() {
                    a(o("PolarisSignupActions").setDismissRegulatoryConsentModal()), r && o("PolarisNavigationUtils").openURLWithFullPageReload("/")
                },
                children: s._( /*BTDS*/ "Close")
            })
        }), t[0] = a, t[1] = r, t[2] = i) : i = t[2], i
    }

    function h() {
        o("PolarisNavigationUtils").openURLWithFullPageReload(o("polarisGetAppPlatform").isIOS() ? _ : f)
    }
    l.default = g
}), 226)
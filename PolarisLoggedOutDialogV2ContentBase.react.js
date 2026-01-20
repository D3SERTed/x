__d("PolarisLoggedOutDialogV2ContentBase.react", ["PolarisLoggedOutDialogV2ContentBaseImpl.react", "react", "react-compiler-runtime", "usePolarisLoggedOutDialogV2Avatar", "usePolarisLoggedOutDialogV2PrimaryCTA", "usePolarisLoggedOutDialogV2SecondaryCTA", "usePolarisLoggedOutDialogV2Text"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.currentPageOwner,
            a = e.currentPostId,
            i = e.customData,
            l = e.dialogType,
            u = e.intentSource,
            c = e.locationName,
            d = e.sharerInformation,
            m = e.showTermsAndPolicyLink,
            p = e.variantShownV2,
            _ = m === void 0 ? !1 : m,
            f = o("usePolarisLoggedOutDialogV2Text").usePolarisLoggedOutDialogV2Text(n, c, l, u, a, d, p, i),
            g = f.bodyText,
            h = f.headerText,
            y = f.trigger,
            C = o("usePolarisLoggedOutDialogV2Avatar").usePolarisLoggedOutDialogV2Avatar(n, p, u, a, d, i),
            b = o("usePolarisLoggedOutDialogV2PrimaryCTA").usePolarisLoggedOutDialogV2PrimaryCTA(p, i),
            v = r("usePolarisLoggedOutDialogV2SecondaryCTA")(n, p, l, a, d, i),
            S;
        return t[0] !== C || t[1] !== g || t[2] !== l || t[3] !== h || t[4] !== b || t[5] !== v || t[6] !== _ || t[7] !== y ? (S = s.jsx(r("PolarisLoggedOutDialogV2ContentBaseImpl.react"), {
            avatar: C,
            bodyText: g,
            dialogType: l,
            headerText: h,
            primaryCTA: b,
            secondaryCTA: v,
            showTermsAndPolicyLink: _,
            textTrigger: y
        }), t[0] = C, t[1] = g, t[2] = l, t[3] = h, t[4] = b, t[5] = v, t[6] = _, t[7] = y, t[8] = S) : S = t[8], S
    }
    l.default = u
}), 98)
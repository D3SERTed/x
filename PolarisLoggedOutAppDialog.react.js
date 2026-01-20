__d("PolarisLoggedOutAppDialog.react", ["IGDSBox.react", "IGDSDialogBackwardsCompatibilityWrapper.react", "IGDSDialogLegacy.react", "PolarisLoggedOutAppSheetInnerContent.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.intentSource,
            a = e.onDismiss,
            i = e.variantShown,
            l = e.variantShownV2,
            u;
        t[0] !== n || t[1] !== i || t[2] !== l ? (u = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "column",
            padding: 4,
            position: "relative",
            children: s.jsx(r("PolarisLoggedOutAppSheetInnerContent.react"), {
                intentSource: n,
                variantShown: i,
                variantShownV2: l
            })
        }), t[0] = n, t[1] = i, t[2] = l, t[3] = u) : u = t[3];
        var c;
        return t[4] !== a || t[5] !== u ? (c = s.jsx(r("IGDSDialogBackwardsCompatibilityWrapper.react"), {
            children: s.jsx(r("IGDSDialogLegacy.react"), {
                closeButtonPosition: "background",
                disableClosingWithMask: !1,
                onClose: a,
                children: u
            })
        }), t[4] = a, t[5] = u, t[6] = c) : c = t[6], c
    }
    l.default = u
}), 98)
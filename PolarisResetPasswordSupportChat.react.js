__d("PolarisResetPasswordSupportChat.react", ["IGDSBox.react", "JSResourceForInteraction", "lazyLoadComponent", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("lazyLoadComponent")(r("JSResourceForInteraction")("CSIGExperienceLazyLoaded").__setRef("PolarisResetPasswordSupportChat.react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e.contactIdentifier,
            a;
        return t[0] !== n ? (a = s.jsx("div", {
            children: s.jsx(r("IGDSBox.react"), {
                children: s.jsx(u, {
                    contactIdentifier: n,
                    entryPointId: 16
                })
            })
        }), t[0] = n, t[1] = a) : a = t[1], a
    }
    l.default = c
}), 98)
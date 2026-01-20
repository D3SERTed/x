__d("PolarisQPFooterBanner.react", ["PolarisQPStandardMegaphone.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.body,
            r = e.dismissAction,
            a = e.image,
            i = e.imageSize,
            l = e.onDismissButtonClick,
            u = e.onPrimaryButtonClick,
            c = e.onSecondaryButtonClick,
            d = e.primaryAction,
            m = e.secondaryAction,
            p = e.slot,
            _ = e.title,
            f;
        return t[0] !== n || t[1] !== r || t[2] !== a || t[3] !== i || t[4] !== l || t[5] !== u || t[6] !== c || t[7] !== d || t[8] !== m || t[9] !== p || t[10] !== _ ? (f = s.jsx(o("PolarisQPStandardMegaphone.react").QPStandardMegaphone, {
            body: n,
            dismissAction: r,
            image: a,
            imageSize: i,
            onDismissButtonClick: l,
            onPrimaryButtonClick: u,
            onSecondaryButtonClick: c,
            primaryAction: d,
            secondaryAction: m,
            slot: p,
            title: _,
            type: "loggedOut"
        }), t[0] = n, t[1] = r, t[2] = a, t[3] = i, t[4] = l, t[5] = u, t[6] = c, t[7] = d, t[8] = m, t[9] = p, t[10] = _, t[11] = f) : f = t[11], f
    }
    l.default = u
}), 98)
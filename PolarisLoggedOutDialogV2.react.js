__d("PolarisLoggedOutDialogV2.react", ["PolarisLoggedOutDialogV2Container", "PolarisLoggedOutDialogV2Content.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["onDismiss", "size"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = o("react-compiler-runtime").c(10),
            a, i, l;
        n[0] !== t ? (a = t.onDismiss, l = t.size, i = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = a, n[2] = i, n[3] = l) : (a = n[1], i = n[2], l = n[3]);
        var s = l === void 0 ? "default" : l,
            c;
        n[4] !== i ? (c = u.jsx(r("PolarisLoggedOutDialogV2Content.react"), babelHelpers.extends({}, i)), n[4] = i, n[5] = c) : c = n[5];
        var d;
        return n[6] !== a || n[7] !== s || n[8] !== c ? (d = u.jsx(r("PolarisLoggedOutDialogV2Container"), {
            onDismiss: a,
            size: s,
            children: c
        }), n[6] = a, n[7] = s, n[8] = c, n[9] = d) : d = n[9], d
    }
    l.default = c
}), 98)
__d("IGDSDialog.react", ["BaseDialogLabelIDProvider", "IGDSDialogContainer.react", "IGDSDialogPage.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["anchorXStyle", "aria-label", "disableClosingWithMask", "onClose", "ref", "size", "testid"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = o("react-compiler-runtime").c(20),
            a, i, l, s, c, d, m, p;
        n[0] !== t ? (a = t.anchorXStyle, i = t["aria-label"], l = t.disableClosingWithMask, s = t.onClose, d = t.ref, m = t.size, p = t.testid, c = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = a, n[2] = i, n[3] = l, n[4] = s, n[5] = c, n[6] = d, n[7] = m, n[8] = p) : (a = n[1], i = n[2], l = n[3], s = n[4], c = n[5], d = n[6], m = n[7], p = n[8]);
        var _;
        n[9] !== c ? (_ = u.jsx(r("IGDSDialogPage.react"), babelHelpers.extends({}, c)), n[9] = c, n[10] = _) : _ = n[10];
        var f;
        return n[11] !== a || n[12] !== i || n[13] !== l || n[14] !== s || n[15] !== d || n[16] !== m || n[17] !== _ || n[18] !== p ? (f = u.jsx(o("BaseDialogLabelIDProvider").BaseDialogLabelIDProvider, {
            children: u.jsx(r("IGDSDialogContainer.react"), {
                anchorXStyle: a,
                "aria-label": i,
                disableClosingWithMask: l,
                onClose: s,
                ref: d,
                size: m,
                testid: void 0,
                children: _
            })
        }), n[11] = a, n[12] = i, n[13] = l, n[14] = s, n[15] = d, n[16] = m, n[17] = _, n[18] = p, n[19] = f) : f = n[19], f
    }
    l.default = c
}), 98)
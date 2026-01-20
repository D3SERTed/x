__d("XMDSDialog.react", ["BaseDialogLabelIDProvider", "XMDSDialogContainer.react", "XMDSDialogPage.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "anchorXStyle", "aria-label", "disableClosingWithMask", "enableBottomSheetBehavior", "fitToSize", "mobileFullHeight", "onClose", "size", "testid"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.ref,
            a = t.anchorXStyle,
            i = t["aria-label"],
            l = t.disableClosingWithMask,
            s = t.enableBottomSheetBehavior,
            c = t.fitToSize,
            d = t.mobileFullHeight,
            m = t.onClose,
            p = t.size,
            _ = t.testid,
            f = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(o("BaseDialogLabelIDProvider").BaseDialogLabelIDProvider, {
            children: u.jsx(r("XMDSDialogContainer.react"), {
                anchorXStyle: a,
                "aria-label": i,
                disableClosingWithMask: l,
                enableBottomSheetBehavior: s,
                fitToSize: c,
                mobileFullHeight: d,
                onClose: m,
                ref: n,
                size: p,
                testid: void 0,
                children: u.jsx(r("XMDSDialogPage.react"), babelHelpers.extends({}, f))
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)
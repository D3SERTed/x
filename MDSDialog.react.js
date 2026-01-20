__d("MDSDialog.react", ["BaseDialogLabelIDProvider", "MDSDialogContainer.react", "MDSDialogPage.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "anchorXStyle", "disableClosingWithMask", "onClose", "size", "testid"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.ref,
            a = t.anchorXStyle,
            i = t.disableClosingWithMask,
            l = t.onClose,
            s = t.size,
            c = t.testid,
            d = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(o("BaseDialogLabelIDProvider").BaseDialogLabelIDProvider, {
            children: u.jsx(r("MDSDialogContainer.react"), {
                anchorXStyle: a,
                disableClosingWithMask: i,
                onClose: l,
                ref: n,
                size: s,
                testid: void 0,
                children: u.jsx(r("MDSDialogPage.react"), babelHelpers.extends({}, d))
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)
__d("FDSDialog.react", ["BaseDialogLabelIDProvider", "CometDialogAnimationContext", "FDSDialogContainer.react", "FDSDialogPage.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["anchorXStyle", "aria-label", "disableClosingWithMask", "onClose", "ref", "size", "testid"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useContext,
        m = c.useEffect;

    function p(t) {
        var n = t.anchorXStyle,
            a = t["aria-label"],
            i = t.disableClosingWithMask,
            l = t.onClose,
            s = t.ref,
            c = t.size,
            p = t.testid,
            _ = babelHelpers.objectWithoutPropertiesLoose(t, e),
            f = d(r("CometDialogAnimationContext")),
            g = f.dialogAnimationConfig;
        return m(function() {
            var e;
            g == null || (e = g.animateMount) == null || (e = e.current) == null || e.start()
        }, [g]), u.jsx(o("BaseDialogLabelIDProvider").BaseDialogLabelIDProvider, {
            children: u.jsx(r("FDSDialogContainer.react"), {
                anchorXStyle: n,
                "aria-label": a,
                disableClosingWithMask: i,
                onClose: l,
                ref: s,
                size: c,
                testid: void 0,
                children: u.jsx(r("FDSDialogPage.react"), babelHelpers.extends({}, _))
            })
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)
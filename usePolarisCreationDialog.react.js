__d("usePolarisCreationDialog.react", ["JSResourceForInteraction", "PolarisCreationModalPlaceholder.react", "react", "useIGDSLazyDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("JSResourceForInteraction")("PolarisCreationModal.next.react").__setRef("usePolarisCreationDialog.react");

    function c() {
        return r("useIGDSLazyDialog")(u, d)
    }

    function d(e) {
        return s.jsx(r("PolarisCreationModalPlaceholder.react"), {
            onClose: e
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = c
}), 98)
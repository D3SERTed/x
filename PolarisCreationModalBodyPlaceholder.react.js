__d("PolarisCreationModalBodyPlaceholder.react", ["IGDSBox.react", "IGDSSpinner.react", "react", "react-compiler-runtime", "usePolarisCreationModalDimensions"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u() {
        var e = o("react-compiler-runtime").c(8),
            t = r("usePolarisCreationModalDimensions")(),
            n = t.modalDimensions,
            a;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = s.jsx(r("IGDSSpinner.react"), {
            size: "medium"
        }), e[0] = a) : a = e[0];
        var i;
        return e[1] !== n.height || e[2] !== n.maxHeight || e[3] !== n.maxWidth || e[4] !== n.minHeight || e[5] !== n.minWidth || e[6] !== n.width ? (i = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            height: n.height,
            justifyContent: "center",
            maxHeight: n.maxHeight,
            maxWidth: n.maxWidth,
            minHeight: n.minHeight,
            minWidth: n.minWidth,
            width: n.width,
            children: a
        }), e[1] = n.height, e[2] = n.maxHeight, e[3] = n.maxWidth, e[4] = n.minHeight, e[5] = n.minWidth, e[6] = n.width, e[7] = i) : i = e[7], i
    }
    l.default = u
}), 98)
__d("PolarisStepIndicator.react", ["cx", "joinClasses", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = "horizontal",
        d = "vertical",
        m = "default",
        p = "immersiveViewer",
        _ = "overlay",
        f = "overlayShadow",
        g = "lightContrast";

    function h(e) {
        var t = o("react-compiler-runtime").c(11),
            n = e.className,
            a = e.direction,
            i = e.numSteps,
            l = e.selectedStep,
            s = e.style,
            h = a === void 0 ? c : a,
            y = s === void 0 ? m : s,
            C = h === d,
            b = h === c,
            v = y === m,
            S = y === _,
            R = y === f,
            L = y === g,
            E = "_acvz" + (C ? " _acnd" : "") + (b ? " _acnc" : "") + (v ? " _acne" : "") + (S ? " _acng" : "") + (R ? " _acnh" : "") + (y === p ? " _any_" : "") + (L ? " _atpp" : ""),
            k;
        t[0] !== n || t[1] !== E ? (k = r("joinClasses")(n, E), t[0] = n, t[1] = E, t[2] = k) : k = t[2];
        var I;
        if (t[3] !== i || t[4] !== l) {
            var T;
            t[6] !== l ? (T = function(t, n) {
                return u.jsx("div", {
                    className: "_acnb" + (n === l ? " _acnf" : "")
                }, "step" + n)
            }, t[6] = l, t[7] = T) : T = t[7], I = new Array(i).fill(0).map(T), t[3] = i, t[4] = l, t[5] = I
        } else I = t[5];
        var D;
        return t[8] !== k || t[9] !== I ? (D = u.jsx("div", {
            className: k,
            children: I
        }), t[8] = k, t[9] = I, t[10] = D) : D = t[10], D
    }
    l.default = h
}), 98)
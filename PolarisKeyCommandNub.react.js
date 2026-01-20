__d("PolarisKeyCommandNub.react", ["PolarisCompactKeyCommandDisplay.react", "getPolarisKeyCommandConfig", "react", "react-compiler-runtime", "useGlobalKeyCommands"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useMemo,
        m = u.useState;

    function p() {
        var e = o("react-compiler-runtime").c(11),
            t = m(!1),
            n = t[0],
            a = t[1],
            i;
        e[0] !== n ? (i = function() {
            a(!n)
        }, e[0] = n, e[1] = i) : i = e[1];
        var l = i,
            u;
        e[2] !== l ? (u = o("getPolarisKeyCommandConfig").getPolarisKeyCommandConfig("global", "toggleNub", l), e[2] = l, e[3] = u) : u = e[3];
        var c;
        e[4] !== l ? (c = o("getPolarisKeyCommandConfig").getPolarisKeyCommandConfig("global", "toggleNubFunctionKey", l), e[4] = l, e[5] = c) : c = e[5];
        var d;
        e[6] !== u || e[7] !== c ? (d = [u, c], e[6] = u, e[7] = c, e[8] = d) : d = e[8];
        var p = d;
        r("useGlobalKeyCommands")(p);
        var _;
        if (e[9] !== n) {
            var f = function() {
                return n ? s.jsx(r("PolarisCompactKeyCommandDisplay.react"), {
                    onHide: function() {
                        a(!1)
                    }
                }) : null
            };
            _ = f(), e[9] = n, e[10] = _
        } else _ = e[10];
        return _
    }
    l.default = p
}), 98)
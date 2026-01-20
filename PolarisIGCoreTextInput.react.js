__d("PolarisIGCoreTextInput.react", ["cx", "getTextDirection", "joinClasses", "react", "usePolarisHideOutline"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["ref"],
        u, c = u || (u = o("react")),
        d = u.useState;

    function m(e) {
        var t = e.backgroundColor;
        return (t === "ig-secondary-background" ? "_aaic" : "") + (t === "transparent" ? " _aaid" : "")
    }

    function p(e) {
        var t = e.height,
            n = {};
        return t !== void 0 && (n.height = t), n
    }

    function _(t) {
        var n, o = t.ref,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e),
            i = d(!1),
            l = i[0],
            s = i[1],
            u = function(t) {
                s(!1), a.onBlur && a.onBlur(t)
            },
            _ = function(t) {
                s(!0), a.onFocus && a.onFocus(t)
            },
            g = a["aria-describedby"],
            h = a["aria-label"],
            y = a["aria-labelledby"],
            C = a.autoCapitalize,
            b = a.autoComplete,
            v = a.autoFocus,
            S = a.dangerouslySetClassName,
            R = a["data-testid"],
            L = a.disabled,
            E = a.endAdornment,
            k = a.hasError,
            I = a.height,
            T = a.id,
            D = a.inputMode,
            x = a.maxLength,
            $ = a.name,
            P = a.onChange,
            N = a.onKeyDown,
            M = a.placeholder,
            w = a.readOnly,
            A = a.required,
            F = a.spellCheck,
            O = a.startAdornment,
            B = a.type,
            W = a.value,
            q = a.backgroundColor || "ig-secondary-background",
            U = a.style || "regular",
            V = E != null || O != null,
            H = !!k,
            G = r("usePolarisHideOutline")(),
            z = G[1],
            j = p({
                height: I
            }),
            K = m({
                backgroundColor: q
            }),
            Q = r("joinClasses")("_aaie" + (!H && l ? " _aaif" : "") + (V ? " _aaig" : "") + (H && !V ? " _aaih" : ""), S == null ? void 0 : S.__className, K, z);
        !V && U === "pill" ? Q = r("joinClasses")(Q, "_aaii") : !V && U === "borderless" && (Q = r("joinClasses")(Q, "_aaij"));
        var X = r("getTextDirection")((n = W == null ? void 0 : W.toString()) != null ? n : ""),
            Y = c.jsx("input", {
                "aria-describedby": g,
                "aria-label": h,
                "aria-labelledby": y,
                autoCapitalize: C,
                autoComplete: b,
                autoFocus: v,
                className: Q,
                "data-testid": void 0,
                dir: X,
                disabled: L,
                id: T,
                inputMode: D,
                maxLength: x,
                name: $,
                onBlur: u,
                onChange: P,
                onClick: f,
                onFocus: _,
                onKeyDown: N,
                placeholder: M,
                readOnly: w,
                ref: o,
                required: A,
                spellCheck: F === !1 ? "false" : "true",
                style: V ? void 0 : j,
                type: B || "text",
                value: W
            });
        if (V) {
            var J = r("joinClasses")("_aaik" + (!H && l ? " _aail" : "") + (H ? " _aaim" : "") + (L ? " _aain" : ""), K, z);
            return U === "pill" ? J = r("joinClasses")(J, "_aaio") : U === "borderless" && (J = r("joinClasses")(J, "_aaip")), c.jsxs("label", {
                className: J,
                htmlFor: T,
                style: j,
                children: [O, Y, E]
            })
        }
        return Y
    }

    function f(e) {
        return e.preventDefault()
    }
    l.default = _
}), 98)
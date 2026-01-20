__d("WebBloksIGPhoneNumberInput", ["PolarisCountryCodeUtils", "PolarisPhoneCommonStrings", "PolarisPhoneNumberCountryCodeInput.react", "WebBloksComponentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState;

    function c(e) {
        var t = e.externalStyle,
            n = e.node,
            a = n.getValues(),
            i = o("WebBloksStyle").useStyle(n, t),
            l = i.style,
            c = i.wrapper,
            d = i.wrapperProps,
            m = o("WebBloksComponentContext").useWebBloksContext(),
            p = m.executeCatch,
            _ = u(o("PolarisCountryCodeUtils").countryCodeFromCode(a.country_code)),
            f = _[0],
            g = _[1],
            h = u(a.phone_number || ""),
            y = h[0],
            C = h[1];

        function b(e) {
            g(e), S(e, y)
        }

        function v(e) {
            var t = e.target.value;
            C(t), S(f, t)
        }

        function S(e, t) {
            var r = n.getExpression("on_change");
            r != null && p(n, r, [o("PolarisCountryCodeUtils").stringFromCountryCode(e), t])
        }
        return c(s.jsx("div", babelHelpers.extends({}, d, {
            className: o("WebBloksStyle").WebBloksStyles.container,
            style: l,
            children: s.jsx(r("PolarisPhoneNumberCountryCodeInput.react"), {
                countryCode: f,
                onChange: v,
                onChangeCountryCode: b,
                placeholder: o("PolarisPhoneCommonStrings").PHONE_NUMBER_LABEL,
                value: y
            })
        })))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)
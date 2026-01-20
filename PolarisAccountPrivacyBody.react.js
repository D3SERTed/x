__d("PolarisAccountPrivacyBody.react", ["IGDSBox.react", "IGDSRadioButton.react", "IGDSTextVariants.react", "PolarisAccountPrivacyHelpers", "PolarisAuthStrings", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.selectedBodyOption,
            a = e.setSelectedBodyOption,
            i;
        if (t[0] === Symbol.for("react.memo_cache_sentinel")) {
            var l;
            i = [{
                desc: (l = o("PolarisAuthStrings")).PRIVATE_ACCOUNT_DESCRIPTION,
                label: l.PRIVATE_ACCOUNT,
                value: o("PolarisAccountPrivacyHelpers").PrivacyOptionsEnum.PRIVATE
            }, {
                desc: l.PUBLIC_ACCOUNT_DESCRIPTION,
                label: l.PUBLIC_ACCOUNT,
                value: o("PolarisAccountPrivacyHelpers").PrivacyOptionsEnum.PUBLIC
            }], t[0] = i
        } else i = t[0];
        var u = i,
            c;
        return t[1] !== n || t[2] !== a ? (c = s.jsx(r("IGDSBox.react"), {
            marginTop: 2,
            position: "relative",
            children: u.map(function(e) {
                return s.jsx(r("IGDSBox.react"), {
                    marginBottom: 4,
                    marginTop: 3,
                    children: s.jsx(r("IGDSRadioButton.react"), {
                        isChecked: e.value === n,
                        label: s.jsxs(s.Fragment, {
                            children: [s.jsx(r("IGDSBox.react"), {
                                children: s.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
                                    textAlign: "start",
                                    children: e.label
                                })
                            }), s.jsx(r("IGDSBox.react"), {
                                marginTop: 1,
                                position: "relative",
                                children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                                    color: "secondaryText",
                                    textAlign: "start",
                                    children: e.desc
                                })
                            })]
                        }),
                        onChange: function() {
                            return a(e.value)
                        },
                        value: e.value
                    })
                }, e.value)
            })
        }), t[1] = n, t[2] = a, t[3] = c) : c = t[3], c
    }
    l.default = u
}), 98)
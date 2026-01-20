__d("PolarisGraphChallengeForm", ["IGDSButton.react", "PolarisReact", "PolarisReasonReact", "PolarisTextInput.react", "Polarisbs_array", "Polarisbs_block", "Polarisbs_caml_array", "Polarisbs_curry", "Polarisbs_js_dict", "Polarisbs_js_primitive", "dompurify", "polarisChallengeTypesRe", "polarisUtilsRe", "xigRequireInterop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("dompurify")(window),
        u = (e = r("xigRequireInterop"))(n("Polarisbs_array")),
        c = e(n("Polarisbs_block")),
        d = e(n("Polarisbs_curry")),
        m = e(n("Polarisbs_js_dict")),
        p = e(n("polarisUtilsRe")),
        _ = e(n("Polarisbs_caml_array")),
        f = e(n("PolarisReasonReact")),
        g = e(n("Polarisbs_js_primitive")),
        h = e(n("polarisChallengeTypesRe"));

    function y(e) {
        var t = e.errorId,
            r = e.errors;
        return r.length !== 0 ? n("PolarisReact").jsx("div", {
            className: "xkh2ocl x1afcbsf xkmlbd1 x1pg5gke x1d3mw78 x1xmf6yo x11t971q x1yztbdb xvc5jky xexx8yu xjfo4ez x18d9i69 xf7qf19 x1yc453h",
            id: t,
            children: r.map(function(e, t) {
                return n("PolarisReact").jsx("p", {
                    children: e
                }, String(t))
            })
        }) : null
    }
    y.displayName = y.name + " [from " + i.id + "]";

    function C(e) {
        var t = e.field,
            r = e.onUpdateFormField,
            o = e.state,
            a = function(a, i, l) {
                var e = String(a.value),
                    s = t.input_name + ("_" + e),
                    u = o[t.input_name],
                    c = u !== void 0 ? u === e : !1;
                return n("PolarisReact").jsxs("div", {
                    children: [n("PolarisReact").jsxs("label", babelHelpers.extends({}, {
                        0: {
                            className: "x1ypdohk x78zum5 x14lvbjj xwhw2v2 x1qughib xdj266r x11t971q xod5an3 xvc5jky x1yc453h xh8yej3"
                        },
                        1: {
                            className: "x78zum5 x14lvbjj xwhw2v2 xdj266r x11t971q xod5an3 xvc5jky xt0e3qv xl56j7k x2b8uid x14atkfc"
                        }
                    } [!i << 0], {
                        htmlFor: s,
                        children: [a.label, n("PolarisReact").jsx("input", {
                            className: "x1s85apg",
                            id: s,
                            name: t.input_name,
                            type: "radio",
                            value: e,
                            onChange: r
                        }), i && n("PolarisReact").jsx("div", babelHelpers.extends({}, {
                            0: {
                                className: "x5ur3kl x6usi7g x1bs97v6 x18dxpii x1c9tyrk xeusxvb x1pahc9y x1ertn4p x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu xamhcws x1alpsbp xlxy82 xyumdvf xmix8c7 x1n2onr6 x1xp8n7a"
                            },
                            1: {
                                className: "x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu xamhcws x1alpsbp xlxy82 xyumdvf xwvrplo x1kemru4 x1y6nauf x1nnzpr5 xcjkox4 x17hkpe9 x3i1296 x101m3lq xa4r2e xni5zzl xieozyd x1m6roc9 x1x824oc xnv8pza x1rtbpqd x8ule7x"
                            }
                        } [!!c << 0]))]
                    }), s), l && n("PolarisReact").jsx("div", {
                        className: "xkh2ocl x5ur3kl x13fuv20 x178xt8z xjm9jq1 xdj266r x11t971q xod5an3 xvc5jky xh8yej3"
                    })]
                }, s)
            },
            i = t.values || [],
            l = i.length;
        return l !== 0 ? l !== 1 ? n("PolarisReact").jsx("div", {
            className: "xkh2ocl x1afcbsf x1lliihq xdj266r x11t971q xvl6max xvc5jky xexx8yu xjfo4ez x18d9i69 xf7qf19",
            children: i.map(function(e, t) {
                return n("PolarisReact").jsx("div", {
                    children: a(e, !0, t < (i.length - 1 | 0))
                }, t)
            })
        }) : n("PolarisReact").jsx("div", {
            className: "xkh2ocl x1afcbsf x1lliihq xdj266r x11t971q xvl6max xvc5jky xexx8yu xjfo4ez x18d9i69 xf7qf19",
            children: a(i[0], !1, !1)
        }) : null
    }
    C.displayName = C.name + " [from " + i.id + "]";

    function b(e) {
        var t = e.field,
            o = e.onUpdateAndSubmit,
            a = e.requestInFlight,
            i = function(i) {
                var e = String(i.value),
                    l = i.html_label,
                    u;
                return l == null ? u = n("PolarisReact").jsx(r("IGDSButton.react"), {
                    label: i.label,
                    isLoading: a,
                    onClick: function() {
                        return o(e, t.input_name)
                    },
                    fullWidth: !0,
                    variant: i.selected ? "primary" : "secondary"
                }) : u = n("PolarisReact").jsx("p", {
                    className: "xtclozq x1pg5gke x1d3mw78 xdj266r x11t971q xod5an3 xvc5jky",
                    children: n("PolarisReact").jsx("span", {
                        dangerouslySetInnerHTML: {
                            __html: s.sanitize(l, {
                                RETURN_TRUSTED_TYPE: !0
                            })
                        }
                    })
                }), n("PolarisReact").jsx("div", {
                    className: "xkh2ocl x1afcbsf x1lliihq xdj266r x11t971q xvc5jky xexx8yu xjfo4ez x18d9i69 xf7qf19 x1yztbdb",
                    children: u
                }, t.input_name + ("_" + e))
            },
            l = t.values || [];
        return n("PolarisReact").jsx("div", {
            children: l.map(function(e) {
                return i(e)
            })
        })
    }
    b.displayName = b.name + " [from " + i.id + "]";

    function v(e) {
        var t = e.field,
            o = e.onUpdateFormField,
            a = e.state;
        return n("PolarisReact").jsx("div", {
            className: "xkh2ocl x1afcbsf x1lliihq xdj266r x11t971q xvc5jky xexx8yu xjfo4ez x18d9i69 xf7qf19 x1yztbdb",
            children: n("PolarisReact").jsx(r("PolarisTextInput.react"), {
                "aria-label": h.ChallengePageNode[0][0](t.value),
                "aria-required": !0,
                className: "x1lugfcp x1md70p1 x1jlmy4 x5ur3kl xr6dgm1 x6usi7g xdjgrl2 x1bs97v6 x13jcrae x18dxpii xfl777x x178xt8z x1mshl7b x1lun4ml x1jh0b49 xso031l x1eu0b6n xpilrb4 xib8a3k x13fuv20 x1q7q2rx x18b5jzi xnl4dzk x1q0q8m5 x1bdz3bx x1t7ytsu x1fqc64z xs83zq4 xt6ovg4 x1ru8ea5 x9f619 x1lliihq x1f6kntn x90ne7k xklk4pu x1uvtmcs xexx8yu xv54qhq x18d9i69 xf7dkkf x1yc453h xh8yej3",
                id: t.input_name,
                name: t.input_name,
                onChange: o,
                placeholder: h.ChallengePageNode[0][1](t.value),
                type: "password",
                value: a[t.input_name] || ""
            })
        })
    }
    v.displayName = v.name + " [from " + i.id + "]";

    function S(e) {
        for (var t = e.field, o = e.onUpdateFormField, a = e.state, i = a[t.input_name] || "", l = [], s = 0; s <= 5; ++s) l.push(n("PolarisReact").jsx("div", babelHelpers.extends({}, {
            0: {},
            1: {
                className: "x19co3pv"
            }
        } [(s < i.length) << 0], {
            children: "\u2013"
        }), s));
        return n("PolarisReact").jsxs("div", {
            className: "x1lliihq x90ne7k xdj266r x11t971q xvl6max xvc5jky x1hzehfu x1n2onr6",
            children: [n("PolarisReact").jsx("div", {
                className: "x78zum5 x14lvbjj x106ei0b x90ne7k x1qughib x1slxwg xh8yej3",
                children: l
            }), n("PolarisReact").jsx(r("PolarisTextInput.react"), {
                "aria-label": h.ChallengePageNode[0][0](t.value),
                "aria-required": !0,
                className: "x1lugfcp xjbqb8w xz2me1f x972fbf x70gw8q x10w94by xelhzav x1qhh985 x1ok3gd1 x14e42zd x1gs7hrr x1lliihq x106ei0b xu3mh0j x90ne7k x1wuqtp xklk4pu xvl6max x1uvtmcs xexx8yu xyri2b x18d9i69 x1c1uobl x10l6tqk x1o0tod x1yc453h x13vifvy xw90zxv",
                name: t.input_name,
                maxLength: 6,
                id: t.input_name,
                onChange: o,
                type: "tel",
                value: i
            })]
        })
    }
    S.displayName = S.name + " [from " + i.id + "]";

    function R(e) {
        var t = e.field,
            o = e.onUpdateFormField,
            a = e.state;
        return n("PolarisReact").jsx("div", {
            className: "xkh2ocl x1afcbsf x1lliihq xdj266r x11t971q xvc5jky xexx8yu xjfo4ez x18d9i69 xf7qf19 x1yztbdb",
            children: n("PolarisReact").jsx(r("PolarisTextInput.react"), {
                "aria-label": h.ChallengePageNode[0][0](t.value),
                "aria-required": !0,
                className: "x1lugfcp x1md70p1 x1jlmy4 x5ur3kl xr6dgm1 x6usi7g xdjgrl2 x1bs97v6 x13jcrae x18dxpii xfl777x x178xt8z x1mshl7b x1lun4ml x1jh0b49 xso031l x1eu0b6n xpilrb4 xib8a3k x13fuv20 x1q7q2rx x18b5jzi xnl4dzk x1q0q8m5 x1bdz3bx x1t7ytsu x1fqc64z xs83zq4 xt6ovg4 x1ru8ea5 x9f619 x1lliihq x1f6kntn x90ne7k xklk4pu x1uvtmcs xexx8yu xv54qhq x18d9i69 xf7dkkf x1yc453h xh8yej3",
                id: t.input_name,
                name: t.input_name,
                placeholder: h.ChallengePageNode[0][1](t.value),
                inputName: t.input_name,
                onChange: o,
                type: "tel",
                value: a[t.input_name] || ""
            })
        })
    }
    R.displayName = R.name + " [from " + i.id + "]";
    var L = f.reducerComponent("GraphChallengeForm");

    function E(e, t, o, a, i, l, s) {
        var f = function(t) {
            var e = o.href;
            return e == null ? a ? d._1(a[0], t) : 0 : (window.location.href = e, 0)
        };
        return [L[0], L[1], L[2], L[3], L[4], L[5], L[6], L[7], L[8], function(s) {
            var m = p.$pipe$unknown(g.null_undefined_to_opt(o.fields), []);
            return n("PolarisReact").createElement("form", {
                className: "xh8yej3",
                onSubmit: function(t) {
                    return t.preventDefault(), d._1(s[3], 0)
                }
            }, u.mapi(function(e, t) {
                var r = t,
                    o = String(e),
                    a = function(t) {
                        var e = t.target;
                        return d._1(s[3], c.__(0, [e.name, e.value]))
                    },
                    l = function(t, n) {
                        var e = [n, t];
                        return e.tag = 1, s[3](e)
                    },
                    u = s[1][0],
                    m = r.__typename;
                switch (m) {
                    case "GraphChallengePageFormChoiceButtonsField":
                        return n("PolarisReact").jsx(b, {
                            field: t,
                            onUpdateAndSubmit: l,
                            requestInFlight: i
                        }, o);
                    case "GraphChallengePageFormChoiceField":
                        return n("PolarisReact").jsx(C, {
                            field: r,
                            onUpdateFormField: a,
                            state: u
                        }, o);
                    case "GraphChallengePageFormPasswordField":
                        return n("PolarisReact").jsx(v, {
                            field: r,
                            onUpdateFormField: a,
                            state: u
                        }, o);
                    case "GraphChallengePageFormSecurityCodeField":
                        return n("PolarisReact").jsx(S, {
                            field: r,
                            onUpdateFormField: a,
                            state: u
                        }, o);
                    case "GraphChallengePageFormTelephoneField":
                        return n("PolarisReact").jsx(R, {
                            field: r,
                            onUpdateFormField: onUpdateFormFiel,
                            state: u
                        }, o);
                    default:
                        return r.__typename
                }
            }, m), n("PolarisReact").jsx(y, {
                errorId: e,
                errors: t
            }), a && l ? n("PolarisReact").jsx("div", {
                className: "x1yztbdb x1sc9c76 x1e6ojxu",
                children: n("PolarisReact").jsx(r("IGDSButton.react"), {
                    label: l[0],
                    isLoading: i,
                    onClick: function(t) {
                        return t.preventDefault(), s[3](0)
                    },
                    fullWidth: !0
                })
            }) : null)
        }, function() {
            var e = p.$pipe$unknown(g.null_undefined_to_opt(o.fields), []),
                t = u.map(function(e) {
                    var t = e.values,
                        n;
                    if (t == null) {
                        var r = e.value;
                        n = r == null ? [
                            [!1, ""]
                        ] : [
                            [!0, p.$pipe$unknown(g.null_undefined_to_opt(r.value), "")]
                        ]
                    } else n = u.map(function(e) {
                        return [e.selected, String(e.value)]
                    }, t);
                    var o = n.filter(function(e) {
                        return e[0]
                    });
                    return o.length !== 0 ? [
                        [e.input_name, _.caml_array_get(o, 0)[1]]
                    ] : 0
                }, e),
                n = p.arrayCompact(t);
            return [m.fromArray(n)]
        }, L[11], function(e, t) {
            var n = function(n, r) {
                var e = m.fromArray(m.entries(t[0]));
                return e[n] = r, [e]
            };
            return typeof e == "number" ? c.__(1, [function(e) {
                return f(e[1][0])
            }]) : e.tag ? c.__(2, [n(e[0], e[1]), function(e) {
                return f(e[1][0])
            }]) : c.__(0, [n(e[0], e[1])])
        }, L[13], L[14]]
    }
    l.ChoiceButtonsField = b, l.PasswordField = v, l.SecurityCodeField = S, l.TelephoneField = R, l.component = L, l.make = E
}), 34)
__d("PolarisDOBFieldSelect.react", ["cx", "IGDSBox.react", "PolarisDateHelpers", "PolarisDateStrings", "PolarisIGCoreText", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(4),
            n;
        if (t[0] !== e.date.month || t[1] !== e.date.year || t[2] !== e.maxDate) {
            n = [];
            for (var r = o("PolarisDateHelpers").getMaxDayForMonthAndYear(e.date.month, e.date.year, e.maxDate), a = o("PolarisDateHelpers").START_DAY; a <= r; a++) n.push(u.jsx("option", {
                title: a,
                value: a,
                children: a
            }, a));
            t[0] = e.date.month, t[1] = e.date.year, t[2] = e.maxDate, t[3] = n
        } else n = t[3];
        return n
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(4),
            n;
        if (t[0] !== e.date.year || t[1] !== e.maxDate.month || t[2] !== e.maxDate.year) {
            n = [];
            for (var r = e.date.year >= e.maxDate.year ? e.maxDate.month : o("PolarisDateHelpers").END_MONTH, a = o("PolarisDateHelpers").START_MONTH; a <= r; a++) {
                var i = o("PolarisDateStrings").getMonthName(a);
                n.push(u.jsx("option", {
                    title: i,
                    value: a,
                    children: i
                }, a))
            }
            t[0] = e.date.year, t[1] = e.maxDate.month, t[2] = e.maxDate.year, t[3] = n
        } else n = t[3];
        return n
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        if (t[0] !== e.maxDate.year) {
            n = [];
            for (var r = Math.min(o("PolarisDateHelpers").MAX_YEAR, e.maxDate.year), a = r; a > o("PolarisDateHelpers").MIN_YEAR; a--) n.push(u.jsx("option", {
                title: a,
                value: a,
                children: a
            }, a));
            t[0] = e.maxDate.year, t[1] = n
        } else n = t[1];
        return n
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(103),
            n = e.align,
            a = e.className,
            i = e.date,
            l = e.errorColor,
            s = e.errorMessage,
            p = e.flex,
            _ = e.maxDate,
            f = e.onDateChange,
            g = e.shouldShowRedesignedSignup,
            h = e.showAge,
            y = n === void 0 ? "center" : n,
            C = l === void 0 ? "ig-error-or-destructive" : l,
            b = p === void 0 ? !1 : p,
            v;
        t[0] !== _ ? (v = _ === void 0 ? o("PolarisDateHelpers").getCurrentDateType() : _, t[0] = _, t[1] = v) : v = t[1];
        var S = v,
            R = g === void 0 ? !1 : g,
            L;
        t[2] !== i || t[3] !== S || t[4] !== f ? (L = function(t) {
            var e = parseInt(t.target.value, 10),
                n = Math.min(i.day, o("PolarisDateHelpers").getMaxDayForMonthAndYear(e, i.year, S));
            f(babelHelpers.extends({}, i, {
                day: n,
                month: e
            }))
        }, t[2] = i, t[3] = S, t[4] = f, t[5] = L) : L = t[5];
        var E = L,
            k;
        t[6] !== i || t[7] !== S || t[8] !== f ? (k = function(t) {
            f(babelHelpers.extends({}, i, {
                day: Math.min(parseInt(t.target.value, 10), o("PolarisDateHelpers").getMaxDayForMonthAndYear(i.month, i.year, S))
            }))
        }, t[6] = i, t[7] = S, t[8] = f, t[9] = k) : k = t[9];
        var I = k,
            T;
        t[10] !== i.day || t[11] !== i.month || t[12] !== S || t[13] !== f ? (T = function(t) {
            var e = Math.min(parseInt(t.target.value, 10), S.year),
                n = e === S.year ? Math.min(i.month, S.month) : i.month,
                r = Math.min(i.day, o("PolarisDateHelpers").getMaxDayForMonthAndYear(n, e, S));
            f({
                day: r,
                month: n,
                year: e
            })
        }, t[10] = i.day, t[11] = i.month, t[12] = S, t[13] = f, t[14] = T) : T = t[14];
        var D = T,
            x = s != null && s !== "",
            $ = (R === !1 ? "_aau-" : "") + " _ap32" + (x && C === "ig-error-or-destructive" ? " _aau_" : "") + (b && !R ? " _aav0" : "") + (R ? " _auew" : "") + (R ? " _auhy" : ""),
            P = (R === !1 ? "_aau-" : "") + " _ap32" + (x && C === "ig-error-or-destructive" ? " _aau_" : "") + (b && !R ? " _aav0" : "") + (R ? " _auew" : "") + (R ? " _auhz" : ""),
            N = (R === !1 ? "_aau-" : "") + " _ap32" + (x && C === "ig-error-or-destructive" ? " _aau_" : "") + (b && !R ? " _aav0" : "") + (R ? " _auew" : "") + (R ? " _auh-" : ""),
            M = R ? "_auex _9z-6" : "_aav1 _9z-6",
            w;
        t[15] !== i || t[16] !== C || t[17] !== x || t[18] !== h ? (w = h === !0 && u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginTop: 1,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreText").Body2, {
                color: x ? C : "ig-secondary-text",
                textAlign: "center",
                children: o("PolarisDateStrings").getAgeText(o("PolarisDateHelpers").getAge(i))
            })
        }), t[15] = i, t[16] = C, t[17] = x, t[18] = h, t[19] = w) : w = t[19];
        var A = b ? "_aav2" : "",
            F = "_aav3" + (b ? " _aav0" : "") + (b ? " _aav2" : ""),
            O;
        t[20] !== R ? (O = R ? {
            position: "relative"
        } : void 0, t[20] = R, t[21] = O) : O = t[21];
        var B;
        t[22] !== R ? (B = R && u.jsx("span", {
            style: {
                color: "rgb(var(--ig-secondary-text))",
                fontSize: "12px",
                left: "9px",
                pointerEvents: "none",
                position: "absolute",
                top: "4px"
            },
            children: o("PolarisDateStrings").MONTH_LABEL_WITHOUT_COLON
        }), t[22] = R, t[23] = B) : B = t[23];
        var W;
        t[24] !== M ? (W = u.jsx("span", {
            className: M
        }), t[24] = M, t[25] = W) : W = t[25];
        var q;
        t[26] !== R ? (q = R ? {
            paddingTop: "18px"
        } : void 0, t[26] = R, t[27] = q) : q = t[27];
        var U;
        t[28] !== i || t[29] !== S ? (U = u.jsx(d, {
            date: i,
            maxDate: S
        }), t[28] = i, t[29] = S, t[30] = U) : U = t[30];
        var V;
        t[31] !== i.month || t[32] !== E || t[33] !== $ || t[34] !== q || t[35] !== U ? (V = u.jsx("select", {
            className: $,
            onBlur: E,
            onChange: E,
            style: q,
            title: o("PolarisDateStrings").MONTH_LABEL,
            value: i.month,
            children: U
        }), t[31] = i.month, t[32] = E, t[33] = $, t[34] = q, t[35] = U, t[36] = V) : V = t[36];
        var H;
        t[37] !== F || t[38] !== O || t[39] !== B || t[40] !== W || t[41] !== V ? (H = u.jsxs("span", {
            className: F,
            style: O,
            children: [B, W, V]
        }), t[37] = F, t[38] = O, t[39] = B, t[40] = W, t[41] = V, t[42] = H) : H = t[42];
        var G;
        t[43] !== R ? (G = R ? {
            position: "relative"
        } : void 0, t[43] = R, t[44] = G) : G = t[44];
        var z;
        t[45] !== R ? (z = R && u.jsx("span", {
            style: {
                color: "rgb(var(--ig-secondary-text))",
                fontSize: "12px",
                left: "9px",
                pointerEvents: "none",
                position: "absolute",
                top: "4px"
            },
            children: o("PolarisDateStrings").DAY_LABEL_WITHOUT_COLON
        }), t[45] = R, t[46] = z) : z = t[46];
        var j;
        t[47] !== M ? (j = u.jsx("span", {
            className: M
        }), t[47] = M, t[48] = j) : j = t[48];
        var K;
        t[49] !== R ? (K = R ? {
            paddingTop: "18px"
        } : void 0, t[49] = R, t[50] = K) : K = t[50];
        var Q;
        t[51] !== i || t[52] !== S ? (Q = u.jsx(c, {
            date: i,
            maxDate: S
        }), t[51] = i, t[52] = S, t[53] = Q) : Q = t[53];
        var X;
        t[54] !== i.day || t[55] !== P || t[56] !== I || t[57] !== K || t[58] !== Q ? (X = u.jsx("select", {
            className: P,
            onBlur: I,
            onChange: I,
            style: K,
            title: o("PolarisDateStrings").DAY_LABEL,
            value: i.day,
            children: Q
        }), t[54] = i.day, t[55] = P, t[56] = I, t[57] = K, t[58] = Q, t[59] = X) : X = t[59];
        var Y;
        t[60] !== G || t[61] !== z || t[62] !== j || t[63] !== X ? (Y = u.jsxs("span", {
            className: "_aav3",
            style: G,
            children: [z, j, X]
        }), t[60] = G, t[61] = z, t[62] = j, t[63] = X, t[64] = Y) : Y = t[64];
        var J;
        t[65] !== R ? (J = R ? {
            position: "relative"
        } : void 0, t[65] = R, t[66] = J) : J = t[66];
        var Z;
        t[67] !== R ? (Z = R && u.jsx("span", {
            style: {
                color: "rgb(var(--ig-secondary-text))",
                fontSize: "12px",
                left: "9px",
                pointerEvents: "none",
                position: "absolute",
                top: "4px"
            },
            children: o("PolarisDateStrings").YEAR_LABEL_WITHOUT_COLON
        }), t[67] = R, t[68] = Z) : Z = t[68];
        var ee;
        t[69] !== M ? (ee = u.jsx("span", {
            className: M
        }), t[69] = M, t[70] = ee) : ee = t[70];
        var te;
        t[71] !== R ? (te = R ? {
            paddingTop: "18px"
        } : void 0, t[71] = R, t[72] = te) : te = t[72];
        var ne;
        t[73] !== S ? (ne = u.jsx(m, {
            maxDate: S
        }), t[73] = S, t[74] = ne) : ne = t[74];
        var re;
        t[75] !== i.year || t[76] !== D || t[77] !== te || t[78] !== ne || t[79] !== N ? (re = u.jsx("select", {
            className: N,
            onBlur: D,
            onChange: D,
            style: te,
            title: o("PolarisDateStrings").YEAR_LABEL,
            value: i.year,
            children: ne
        }), t[75] = i.year, t[76] = D, t[77] = te, t[78] = ne, t[79] = N, t[80] = re) : re = t[80];
        var oe;
        t[81] !== J || t[82] !== Z || t[83] !== ee || t[84] !== re ? (oe = u.jsxs("span", {
            className: "_aav3",
            style: J,
            children: [Z, ee, re]
        }), t[81] = J, t[82] = Z, t[83] = ee, t[84] = re, t[85] = oe) : oe = t[85];
        var ae;
        t[86] !== A || t[87] !== H || t[88] !== Y || t[89] !== oe ? (ae = u.jsxs("span", {
            className: A,
            children: [H, Y, oe]
        }), t[86] = A, t[87] = H, t[88] = Y, t[89] = oe, t[90] = ae) : ae = t[90];
        var ie;
        t[91] !== C || t[92] !== s || t[93] !== x ? (ie = x && u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginTop: 1,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreText").Body2, {
                color: C,
                textAlign: "center",
                children: s
            })
        }), t[91] = C, t[92] = s, t[93] = x, t[94] = ie) : ie = t[94];
        var le;
        t[95] !== y || t[96] !== w || t[97] !== ae || t[98] !== ie ? (le = u.jsxs(r("IGDSBox.react"), {
            alignItems: y,
            position: "relative",
            children: [w, ae, ie]
        }), t[95] = y, t[96] = w, t[97] = ae, t[98] = ie, t[99] = le) : le = t[99];
        var se;
        return t[100] !== a || t[101] !== le ? (se = u.jsx("div", {
            className: a,
            children: le
        }), t[100] = a, t[101] = le, t[102] = se) : se = t[102], se
    }
    l.default = p
}), 98)
__d("PolarisLoggedOutNetzDGReportLink.react", ["fbt", "PolarisConfig", "PolarisExternalLink.react", "PolarisIGCoreText", "PolarisLinkBuilder", "PolarisReactRedux.react", "PolarisReportUnderLawDialogItem.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        if (e === "DSA") s._( /*BTDS*/ "report content you believe is unlawful");
        else {
            if (e === "UKOSA") return s._( /*BTDS*/ "Fill in form");
            if (e === "JAPAN_IDPA") return s._( /*BTDS*/ "Fill in form");
            if (e === "CA_SMT") return s._( /*BTDS*/ "Fill in form")
        }
        return s._( /*BTDS*/ "report content you believe is unlawful")
    }

    function d(e, t) {
        return e === "DSA" ? s._( /*BTDS*/ "You can also {= report content you believe is unlawful} in your country without logging in.", [s._param("= report content you believe is unlawful", t)]) : e === "UKOSA" ? s._( /*BTDS*/ "In the UK, you can create a detailed report for something that breaks the law. {= Fill in form}", [s._param("= Fill in form", t)]) : e === "JAPAN_IDPA" ? s._( /*BTDS*/ "In Japan, you can create a detailed report for content that you believe is unlawful under specific local laws. {= Fill in form}", [s._param("= Fill in form", t)]) : e === "CA_SMT" ? s._( /*BTDS*/ "In California, you can create a detailed report for content that contains intimate imagery, bullying and more. {= Fill in form}", [s._param("= Fill in form", t)]) : s._( /*BTDS*/ "You can also {= report content you believe is unlawful} under the Network Enforcement Act (NetzDG) without logging in.", [s._param("= report content you believe is unlawful", t)])
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(27),
            n = e.reportedUrlOrContentId,
            a = e.reportingType,
            i = e.textSize,
            l = e.username,
            s = o("PolarisReactRedux.react").useSelector(p),
            m, _, f, g, h, y, C;
        if (t[0] !== s || t[1] !== n || t[2] !== a || t[3] !== i || t[4] !== l) {
            C = Symbol.for("react.early_return_sentinel");
            e: {
                var b, v = (b = o("PolarisConfig").getLoggedOutReportingVariantForUser()) != null ? b : "NETZDG";
                if (!["NETZDG", "DSA", "UKOSA", "JAPAN_IDPA", "CA-SMT"].includes(v)) {
                    C = null;
                    break e
                }
                var S;t[12] !== s || t[13] !== n || t[14] !== a || t[15] !== l ? (S = s != null ? s : o("PolarisReportUnderLawDialogItem.react").buildReportedContentLink(l, n != null ? n : "", a != null ? a : o("PolarisReportUnderLawDialogItem.react").InstagramLegalReportingType.OTHER), t[12] = s, t[13] = n, t[14] = a, t[15] = l, t[16] = S) : S = t[16];
                var R = S,
                    L = o("PolarisReportUnderLawDialogItem.react").REGULATION_CONTACT_FORM_URL_MAPPING[v],
                    E;
                if (t[17] !== L || t[18] !== R) {
                    var k = o("PolarisConfig").getCountryCode();
                    E = R != null ? o("PolarisLinkBuilder").buildDSALegalReportLink(L, R, k) : L, t[17] = L, t[18] = R, t[19] = E
                } else E = t[19];
                var I = E;m = r("PolarisIGCoreText"),
                _ = "ig-secondary-text",
                f = "polaris-logged-out-netzdg-report-link",
                g = i,
                h = "center",
                y = d(v, u.jsx(r("PolarisExternalLink.react"), {
                    href: I,
                    children: c(v)
                }))
            }
            t[0] = s, t[1] = n, t[2] = a, t[3] = i, t[4] = l, t[5] = m, t[6] = _, t[7] = f, t[8] = g, t[9] = h, t[10] = y, t[11] = C
        } else m = t[5], _ = t[6], f = t[7], g = t[8], h = t[9], y = t[10], C = t[11];
        if (C !== Symbol.for("react.early_return_sentinel")) return C;
        var T;
        return t[20] !== m || t[21] !== _ || t[22] !== f || t[23] !== g || t[24] !== h || t[25] !== y ? (T = u.jsx(m, {
            color: _,
            "data-testid": void 0,
            size: g,
            textAlign: h,
            children: y
        }), t[20] = m, t[21] = _, t[22] = f, t[23] = g, t[24] = h, t[25] = y, t[26] = T) : T = t[26], T
    }

    function p(e) {
        return e.navigation.loginModalContentReportingLink
    }
    l.default = m
}), 226)
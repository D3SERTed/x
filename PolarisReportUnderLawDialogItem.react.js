__d("PolarisReportUnderLawDialogItem.react", ["fbt", "$InternalEnum", "IGCoreDialog.react", "IGDSContextMenuItem.react", "PolarisConfig", "PolarisExternalRoutes", "PolarisLinkBuilder", "PolarisMenuUtils", "URI", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = n("$InternalEnum").Mirrored(["COMMENT", "POST", "PROFILE", "STATEFUL", "STORY", "OTHER"]),
        m = s._( /*BTDS*/ "Report under NetzDG"),
        p = s._( /*BTDS*/ "Report under CPA"),
        _ = s._( /*BTDS*/ "Report account"),
        f = s._( /*BTDS*/ "Report account"),
        g = s._( /*BTDS*/ "Report account"),
        h = s._( /*BTDS*/ "Report account"),
        y = {
            CA_SMT: h,
            CPA: p,
            DSA: _,
            JAPAN_IDPA: g,
            NETZDG: m,
            UKOSA: f
        },
        C = {
            CA_SMT: o("PolarisExternalRoutes").CA_SMT_REPORT_CONTACT_FORM_PATH,
            CPA: o("PolarisExternalRoutes").CPA_REPORT_CONTACT_FORM_PATH,
            DSA: o("PolarisExternalRoutes").DSA_REPORT_CONTACT_FORM_PATH,
            JAPAN_IDPA: o("PolarisExternalRoutes").JAPAN_IDPA_REPORT_CONTACT_FORM_PATH,
            NETZDG: o("PolarisExternalRoutes").NETZDG_REPORT_CONTACT_FORM_PATH,
            UKOSA: o("PolarisExternalRoutes").UKOSA_REPORT_CONTACT_FORM_PATH
        },
        b = "inputPosterUsername",
        v = "content_id";

    function S(e) {
        return y[e]
    }

    function R(e, t, n, r) {
        var a = C[e],
            i = o("PolarisConfig").getCountryCode(),
            l = L(n, t, r);
        return o("PolarisLinkBuilder").buildDSALegalReportLink(a, l, i)
    }

    function L(e, t, n) {
        switch (n) {
            case d.POST:
                return o("PolarisLinkBuilder").BASE_INSTAGRAM_URL + o("PolarisLinkBuilder").buildMediaLink(t).toString();
            case d.PROFILE:
                return e != null ? o("PolarisLinkBuilder").BASE_INSTAGRAM_URL + o("PolarisLinkBuilder").buildUserLink(e).toString() : t;
            case d.STORY:
            case d.COMMENT:
            case d.STATEFUL:
            case d.OTHER:
                return t
        }
    }

    function E(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.contentId,
            r = e.reportingType,
            a = e.reportingUrl,
            i = e.username,
            l;
        return t[0] !== n || t[1] !== r || t[2] !== a || t[3] !== i ? (l = c.jsx(k, {
            contentId: n,
            menuType: o("PolarisMenuUtils").MenuType.DIALOG,
            reportingType: r,
            reportingUrl: a,
            username: i
        }), t[0] = n, t[1] = r, t[2] = a, t[3] = i, t[4] = l) : l = t[4], l
    }

    function k(t) {
        var n = o("react-compiler-runtime").c(12),
            a = t.contentId,
            i = t.menuType,
            l = t.reportingType,
            s = t.reportingUrl,
            u = t.username,
            m = i === void 0 ? o("PolarisMenuUtils").MenuType.DIALOG : i,
            p = o("PolarisConfig").isLoggedOutFRXEligible();
        if (!p) return null;
        var _, f;
        if (n[0] !== a || n[1] !== l || n[2] !== s || n[3] !== u) {
            var g, h = (g = o("PolarisConfig").getLoggedOutReportingVariantForUser()) != null ? g : "NETZDG";
            f = s != null ? s : R(h, a, u, l != null ? l : d.OTHER), _ = S(h), n[0] = a, n[1] = l, n[2] = s, n[3] = u, n[4] = _, n[5] = f
        } else _ = n[4], f = n[5];
        var y = _,
            C;
        n[6] !== f ? (C = function() {
            (e || (e = r("URI"))).goURIOnNewWindow(f)
        }, n[6] = f, n[7] = C) : C = n[7];
        var b = C,
            v;
        return n[8] !== y || n[9] !== m || n[10] !== b ? (v = m === o("PolarisMenuUtils").MenuType.DIALOG ? c.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            color: "ig-error-or-destructive",
            onClick: b,
            children: y
        }) : c.jsx(o("IGDSContextMenuItem.react").IGDSContextMenuItem, {
            onPress: b,
            title: y,
            titleProps: {
                color: "errorOrDestructive"
            }
        }), n[8] = y, n[9] = m, n[10] = b, n[11] = v) : v = n[11], v
    }
    l.InstagramLegalReportingType = d, l.REGULATION_CONTACT_FORM_URL_MAPPING = C, l.LEGAL_REPORTING_USERNAME_PARAM = b, l.LEGAL_REPORTING_CONTENT_ID_PARAM = v, l.getOptionLabel = S, l.getOptionLink = R, l.buildReportedContentLink = L, l.ReportUnderLawDialogItem = E, l.ReportUnderLawMenuItem = k
}), 226)
__d("PolarisIPViolationReportView.react", ["IGDSBox.react", "PolarisIPViolationReport.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(15),
            n = e.appealOnClick,
            a = e.communityGuidelineBody,
            i = e.communityGuidelineFooter,
            l = e.communityGuidelineHeader,
            u = e.groupUsername,
            c = e.isGroupAdminViewingGroup,
            d = e.modeOfcontentDetectionTexts,
            m = e.modeOfcontentRemovalTexts,
            p = e.reportContexts,
            _ = e.reportIds,
            f = e.reportsAppealable,
            g = e.reportTypes,
            h = e.requestInFlight,
            y = e.responsibleContents,
            C;
        if (t[0] !== n || t[1] !== a || t[2] !== i || t[3] !== l || t[4] !== u || t[5] !== c || t[6] !== d || t[7] !== m || t[8] !== p || t[9] !== _ || t[10] !== g || t[11] !== f || t[12] !== h || t[13] !== y) {
            var b = [];
            for (var v of _.entries()) {
                var S = v[0],
                    R = v[1];
                b.push(s.jsx(r("IGDSBox.react"), {
                    position: "relative",
                    children: s.jsx(r("PolarisIPViolationReport.react"), {
                        appealable: f[R],
                        appealOnClick: n,
                        collapsible: _.length > 1,
                        groupUsername: u != null ? u[R] : "",
                        guidelineBody: a[R],
                        guidelineFooter: i[R],
                        guidelineHeader: l[R],
                        isGroupAdminViewingGroup: c != null ? c[R] : !1,
                        modeOfcontentDetectionText: d != null ? d[R] : "",
                        modeOfcontentRemovalText: m != null ? m[R] : "",
                        reportContext: p[R],
                        reportId: R,
                        reportType: g[R],
                        requestInFlight: h,
                        responsibleContents: y[R]
                    })
                }, S))
            }
            C = s.jsx(r("IGDSBox.react"), {
                position: "relative",
                children: b
            }), t[0] = n, t[1] = a, t[2] = i, t[3] = l, t[4] = u, t[5] = c, t[6] = d, t[7] = m, t[8] = p, t[9] = _, t[10] = g, t[11] = f, t[12] = h, t[13] = y, t[14] = C
        } else C = t[14];
        return C
    }
    l.default = u
}), 98)
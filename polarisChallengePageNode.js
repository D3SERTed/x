__d("polarisChallengePageNode", ["PolarisChallengeSnackbarRe", "PolarisGraphChallengeForm", "PolarisGraphChallengePageLabeledList", "PolarisGraphChallengePageUnorderedList", "PolarisReact", "PolarisReasonReact", "Polarisbs_js_primitive", "dompurify", "polarisChallengeHeadingRe", "polarisChallengeHeadingTextRe", "polarisChallengeTextRe", "polarisDeletedContentPreviewPhotoRe", "polarisMapWithTooltipRe", "polarisUtilsRe", "xigRequireInterop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("dompurify")(window),
        u = (e = r("xigRequireInterop"))(n("polarisUtilsRe")),
        c = e(n("PolarisReasonReact")),
        d = e(n("Polarisbs_js_primitive")),
        m = e(n("polarisChallengeTextRe")),
        p = e(n("polarisMapWithTooltipRe")),
        _ = e(n("polarisChallengeHeadingRe")),
        f = e(n("PolarisGraphChallengeForm")),
        g = e(n("PolarisChallengeSnackbarRe")),
        h = e(n("polarisChallengeHeadingTextRe")),
        y = e(n("polarisDeletedContentPreviewPhotoRe")),
        C = e(n("PolarisGraphChallengePageLabeledList")),
        b = e(n("PolarisGraphChallengePageUnorderedList"));
    s.addHook("uponSanitizeAttribute", function(e, t) {
        t.attrName === "href" && t.attrValue === "javascript:_replay()" && (t.forceKeepAttr = !0)
    });

    function v(e, t) {
        return e ? e[0] : t ? n("PolarisReact").createElement("span", {
            dangerouslySetInnerHTML: {
                __html: s.sanitize(t[0], {
                    RETURN_TRUSTED_TYPE: !0
                })
            }
        }) : null
    }

    function S(e, t, r, o, a) {
        var i = r.__typename;
        switch (i) {
            case "GraphChallengePageBanner":
                return c.element([t], 0, g.make(r.banner_text, []));
            case "GraphChallengePageForm":
                var l = r.display,
                    s = l != null && l === "sticky";
                return n("PolarisReact").createElement("div", {
                    key: u.$pipe$unknown(d.null_undefined_to_opt(r.call_to_action), t),
                    className: {
                        0: "xqui205 xh8yej3",
                        1: "xh8yej3 xv15dj8 xjtjk07 x6z3m0z xqui205 x195cp4f x1ce204u x10h7zah"
                    } [!!s << 0]
                }, c.element(0, 0, f.make("form_error", e.errors, r, [o], a, d.null_undefined_to_opt(r.call_to_action), [])));
            case "GraphChallengePageHeader":
                return c.element([t], 0, h.make([1], [c.element(0, 0, _.make(0, [r.title]))]));
            case "GraphChallengePageImagePreview":
                return c.element(0, 0, y.make(d.null_undefined_to_opt(r.caption), r.base64_preview, []));
            case "GraphChallengePageLabeledList":
                return c.element([t], 0, C.make(r, []));
            case "GraphChallengePageMap":
                return c.element([t], 0, p.make(r.location, r.tooltip, []));
            case "GraphChallengePageSecondaryText":
                return c.element([t], 0, m.make([1], [v(d.null_undefined_to_opt(r.text), d.null_undefined_to_opt(r.html))]));
            case "GraphChallengePageSectionHeader":
                var S = r.alignment,
                    R = S != null && S === "left" ? 3 : 4;
                return c.element([t], 0, m.make([R], [v(d.null_undefined_to_opt(r.text), d.null_undefined_to_opt(r.html))]));
            case "GraphChallengePageSubheader":
                return c.element([t], 0, m.make([5], [v(d.null_undefined_to_opt(r.text), d.null_undefined_to_opt(r.html))]));
            case "GraphChallengePageText":
                var L = r.alignment,
                    E = L != null && L === "left" ? 2 : 0;
                return c.element([t], 0, m.make([E], [v(d.null_undefined_to_opt(r.text), d.null_undefined_to_opt(r.html))]));
            case "GraphChallengePageUnorderedList":
                return c.element([t], 0, b.make(r, v, []));
            default:
                return n("PolarisReact").createElement("div", {
                    key: t
                }, r.__typename)
        }
    }
    l.textOrHtml = v, l.makeChallengePageNode = S
}), 34)
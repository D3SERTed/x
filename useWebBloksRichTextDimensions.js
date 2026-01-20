__d("useWebBloksRichTextDimensions", ["WebBloksTextStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = (e || (e = o("react"))).useMemo;

    function u(e) {
        var t = e.get("line_height_multiplier"),
            n = e.get("use_composable_and_extensible_spans"),
            r = e.getSubNodes("spans"),
            a = e.getSubNodes("children"),
            i = e.getSubNodes("spans_for_truncation"),
            l = e.getSubNodes("truncation_spans");
        return s(function() {
            var e, s, u = o("WebBloksTextStyle").getLineHeight(t),
                c = (e = n === !0 ? r : a) != null ? e : [],
                d = (s = n === !0 ? i : l) != null ? s : [],
                m = o("WebBloksTextStyle").getMaxTextSizePx((c != null ? c : []).concat(d != null ? d : []));
            return {
                lineHeight: u,
                textSizePx: m
            }
        }, [a, t, r, i, l, n])
    }
    l.default = u
}), 98)
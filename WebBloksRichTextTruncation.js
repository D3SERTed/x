__d("WebBloksRichTextTruncation", ["WebBloksRichTextTruncationCustom", "WebBloksStyle", "WebBloksTextStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.dimensions,
            o = e.node,
            a = o.get("max_number_of_lines"),
            i = o.getSubNodes("truncation_spans"),
            l = o.getSubNodes("spans_for_truncation"),
            u = a,
            d = i != null && i.length ? i : l;
        return u == null || u === 0 ? t : d == null || d.length < 1 ? s.jsx(c, {
            children: t,
            node: o
        }) : s.jsx(r("WebBloksRichTextTruncationCustom"), {
            dimensions: n,
            node: o,
            truncationSpans: d,
            children: t
        })
    }
    u.displayName = u.name + " [from " + i.id + "]";

    function c(e) {
        var t = e.children,
            n = e.node,
            r = n.get("max_number_of_lines"),
            a = o("WebBloksTextStyle").getLineClampStyle(r, !1);
        return s.jsx("div", {
            className: d.container,
            style: a,
            children: t
        })
    }
    c.displayName = c.name + " [from " + i.id + "]";
    var d = o("WebBloksStyle").createStyles({
        container: {
            overflow: "hidden"
        }
    });
    l.default = u
}), 98)
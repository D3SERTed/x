__d("PolarisChallengeText.react", ["react", "react-compiler-runtime", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            bodyCopy: {
                marginBottom: "xod5an3",
                $$css: !0
            },
            footer: {
                color: "x1roi4f4",
                fontSize: "x1pg5gke",
                lineHeight: "x1d3mw78",
                marginTop: "xdj266r",
                marginInlineEnd: "x11t971q",
                marginBottom: "xod5an3",
                marginInlineStart: "xvc5jky",
                $$css: !0
            },
            leftBodyCopy: {
                alignSelf: "xkh2ocl",
                marginTop: "xdj266r",
                marginInlineEnd: "x14z9mp",
                marginBottom: "xod5an3",
                marginInlineStart: "x1lziwak",
                textAlign: "x1yc453h",
                $$css: !0
            },
            leftSectionHeading: {
                alignSelf: "xkh2ocl",
                borderTopColor: "x5ur3kl",
                borderTopStyle: "x13fuv20",
                borderTopWidth: "x178xt8z",
                fontSize: "xl565be",
                fontWeight: "xwhw2v2",
                lineHeight: "x5dp1im",
                marginTop: "xdj266r",
                marginInlineEnd: "x14z9mp",
                marginBottom: "xod5an3",
                marginInlineStart: "x1lziwak",
                paddingTop: "xz9dl7a",
                textAlign: "x1yc453h",
                $$css: !0
            },
            root: {
                lineHeight: "xd4r4e8",
                marginTop: "xdj266r",
                marginInlineEnd: "x11t971q",
                marginBottom: "xat24cr",
                marginInlineStart: "xvc5jky",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xjfo4ez",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "xf7qf19",
                $$css: !0
            },
            sectionHeading: {
                alignSelf: "xkh2ocl",
                borderTopColor: "x5ur3kl",
                borderTopStyle: "x13fuv20",
                borderTopWidth: "x178xt8z",
                fontSize: "xl565be",
                fontWeight: "xwhw2v2",
                lineHeight: "x5dp1im",
                marginTop: "xdj266r",
                marginInlineEnd: "x11t971q",
                marginBottom: "xod5an3",
                marginInlineStart: "xvc5jky",
                paddingTop: "xz9dl7a",
                $$css: !0
            },
            subheading: {
                fontWeight: "xwhw2v2",
                marginBottom: "x1e56ztr",
                $$css: !0
            }
        };

    function d(t) {
        var n = o("react-compiler-runtime").c(5),
            a = t.children,
            i = t.variant,
            l;
        n[0] !== i ? (l = (e || (e = r("stylex")))(c.root, i === "bodyCopy" && c.bodyCopy, i === "footer" && c.footer, i === "leftBodyCopy" && c.leftBodyCopy, i === "leftSectionHeading" && c.leftSectionHeading, i === "sectionHeading" && c.sectionHeading, i === "subheading" && c.subheading), n[0] = i, n[1] = l) : l = n[1];
        var s = l,
            d;
        return n[2] !== a || n[3] !== s ? (d = u.jsx("p", {
            className: s,
            children: a
        }), n[2] = a, n[3] = s, n[4] = d) : d = n[4], d
    }
    l.default = d
}), 98)
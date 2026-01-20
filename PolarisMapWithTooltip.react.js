__d("PolarisMapWithTooltip.react", ["GeoCoordinates", "PolarisLeafletMapWrapper.react", "PolarisLeafletView", "polarisFormatDate", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = 11,
        c = {
            mapWrapper: {
                borderTopColor: "x1ue4nnr",
                borderInlineEndColor: "x1wv6rt9",
                borderBottomColor: "x1bdgup5",
                borderInlineStartColor: "x122xpl2",
                borderStartStartRadius: "xe37264",
                borderStartEndRadius: "x1jw7q6h",
                borderEndEndRadius: "x9gvnjc",
                borderEndStartRadius: "xamg46c",
                borderTopStyle: "x1qegqen",
                borderInlineEndStyle: "xlpdkhc",
                borderBottomStyle: "x1n9sd5e",
                borderInlineStartStyle: "x2y4167",
                borderTopWidth: "xqj6fck",
                borderInlineEndWidth: "x1422w7b",
                borderBottomWidth: "xxv96y2",
                borderInlineStartWidth: "x1ycde4r",
                boxSizing: "x1afcbsf",
                height: "x18dl8mb x1jzs0pd",
                marginTop: "x14njtx9",
                marginInlineEnd: "x1fn1fz2",
                marginBottom: "xrclju7",
                marginInlineStart: "x188iy8t",
                overflowX: "xei9fk3",
                overflowY: "x1qxsax2",
                width: "xh8yej3",
                zIndex: "x1qhg3ml",
                $$css: !0
            }
        };

    function d(e) {
        var t = o("react-compiler-runtime").c(13),
            n = e.location,
            a = e.platform,
            i = e.time,
            l = e.tooltip,
            d = n.lat,
            m = n.lng,
            p, _, f;
        if (t[0] !== n.lat || t[1] !== n.lng) {
            f = Symbol.for("react.early_return_sentinel");
            e: {
                p = {
                    lat: d,
                    lng: m
                };
                var g = p.lat !== 0 && p.lng !== 0;
                if (!g) {
                    f = null;
                    break e
                }
                _ = new(r("PolarisLeafletView"))({
                    center: new(r("GeoCoordinates"))(p.lat, p.lng),
                    zoom: u
                })
            }
            t[0] = n.lat, t[1] = n.lng, t[2] = p, t[3] = _, t[4] = f
        } else p = t[2], _ = t[3], f = t[4];
        if (f !== Symbol.for("react.early_return_sentinel")) return f;
        var h = _,
            y = l,
            C;
        t[5] !== a || t[6] !== i || t[7] !== y ? (C = y ? s.jsxs("div", {
            children: [s.jsx("div", {
                className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xvs91rp xwhw2v2 x17ydfre xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf",
                children: y.tooltip_title
            }), s.jsx("div", {
                className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x1roi4f4 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf",
                children: y.tooltip_text
            })]
        }) : s.jsxs("div", {
            children: [s.jsx("div", {
                className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xvs91rp xwhw2v2 x17ydfre xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf",
                children: a
            }), s.jsx("div", {
                className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x1roi4f4 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf",
                children: r("polarisFormatDate")(i, "M j, Y g:i A")
            })]
        }), t[5] = a, t[6] = i, t[7] = y, t[8] = C) : C = t[8];
        var b = C,
            v;
        return t[9] !== p || t[10] !== h || t[11] !== b ? (v = s.jsx(r("PolarisLeafletMapWrapper.react"), {
            location: p,
            locationView: h,
            surface: "ig_web_login_challenge",
            tooltip: b,
            xstyle: c.mapWrapper
        }), t[9] = p, t[10] = h, t[11] = b, t[12] = v) : v = t[12], v
    }
    l.default = d
}), 98)
__d("PolarisDeletedContentPreviewPhoto.react", ["fbt", "PolarisPreviewPhoto.react", "PolarisTimestamp.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = (function(e) {
            function t() {
                return e.apply(this, arguments) || this
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.render = function() {
                var e = this.props,
                    t = e.caption,
                    n = e.date,
                    a = e.dimensions,
                    i = e.previewData;
                return i == null ? null : u.jsxs("div", {
                    className: "x1qjc9v5 xkh2ocl x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xozqiw3 xln7xf2 xk390pu xdj266r x14z9mp x1lziwak x1hq5gj4 xexx8yu xjfo4ez x18d9i69 xf7qf19 x1n2onr6 x11njtxf",
                    children: [u.jsx("div", {
                        className: "x1qjc9v5 x5ur3kl x6usi7g x1bs97v6 x18dxpii x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu x1peatla xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf x1fu8urw",
                        children: u.jsx(o("PolarisPreviewPhoto.react").PreviewPhoto, {
                            dimensions: a,
                            previewData: i
                        })
                    }), t != null && u.jsx("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 x1r8uery xdt5ytf x1iyjqo2 xs83m0k xln7xf2 xk390pu xl56j7k x14z9mp xat24cr x1lziwak x14vqqas xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x1yc453h x11njtxf",
                        children: t
                    }), t == null && n != null && u.jsx("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 x1r8uery xdt5ytf x1iyjqo2 xs83m0k xln7xf2 xk390pu xl56j7k x14z9mp xat24cr x1lziwak x14vqqas xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x1yc453h x11njtxf",
                        children: s._( /*BTDS*/ "Posted {A timestamp that states how long ago this media was posted.}", [s._param("A timestamp that states how long ago this media was posted.", u.jsx(r("PolarisTimestamp.react"), {
                            isLong: !0,
                            value: parseInt(n, 10)
                        }))])
                    })]
                })
            }, t
        })(u.Component);
    l.default = c
}), 226)
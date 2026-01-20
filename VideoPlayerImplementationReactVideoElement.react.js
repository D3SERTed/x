__d("VideoPlayerImplementationReactVideoElement.react", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e != null ? e : [],
            n = t[0],
            r = t[1];
        if (n == null && r == null) return null;
        var o = "";
        if (typeof n == "string") o = n;
        else if (Array.isArray(n)) {
            var a = n[0],
                i = n[1];
            o = a + " " + i
        }
        var l = "";
        if (typeof r == "string") l = r;
        else if (Array.isArray(r)) {
            var s = r[0],
                u = r[1];
            l = s + " " + u
        }
        return o + " " + l
    }

    function c(e) {
        var t = e.alt,
            n = e.audioOnly,
            r = e.isSpatial,
            o = r === void 0 ? !1 : r,
            a = e.poster,
            i = e.seoSrc,
            l = e.seoWebCrawlerVideoTracks,
            c = e.videoElementCallbacks,
            d = e.videoElementHDRPatchEnabled_EXPERIMENTAL,
            m = e.videoElementPreloadDisabled,
            p = e.videoElementRefCallback,
            _ = e.videoPixelsFit,
            f = i != null ? babelHelpers.extends({}, c, {
                src: i
            }) : c,
            g = u(_ == null ? void 0 : _.objectPosition);
        return s.jsx("video", babelHelpers.extends({
            "aria-label": t != null ? t : void 0,
            className: {
                0: "x1lliihq x5yr21d xh8yej3",
                2: "x1lliihq x5yr21d xh8yej3 x1ihime0",
                1: "x5yr21d xh8yej3 x1s85apg",
                3: "x5yr21d xh8yej3 x1ihime0 x1s85apg"
            } [(d === !0) << 1 | (n === !0) << 0],
            controls: !1,
            "data-testid": void 0,
            muted: !0,
            playsInline: !0,
            preload: m === !0 ? "none" : void 0
        }, f, {
            poster: a,
            ref: p,
            style: o ? {
                width: "200%"
            } : _ ? {
                objectFit: _.objectFit,
                objectPosition: g
            } : void 0,
            children: l
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)
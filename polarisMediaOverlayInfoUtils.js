__d("polarisMediaOverlayInfoUtils", ["PolarisMediaOverlayInfoTypes"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e == null ? void 0 : e.overlay_layout
    }

    function s(e) {
        return e == null ? void 0 : e.overlay_type
    }

    function u(e) {
        switch (e) {
            case o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_LAYOUTS.BOTTOM_BANNER:
            case o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_LAYOUTS.BOTTOM_BANNER_BLOKS:
            case o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_LAYOUTS.MEDIA_COVER:
            case o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_LAYOUTS.MEDIA_COVER_WITH_BOTTOM_BANNER:
                return !0;
            default:
                return !1
        }
    }

    function c(e) {
        return e === o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_TYPES.MISINFORMATION
    }

    function d(e) {
        return e === o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_TYPES.SENSITIVITY
    }

    function m(e) {
        return e === o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_TYPES.NEWSWORTHY_CONTENT_BOTTOM_BANNER
    }

    function p(e) {
        if (e == null) return null;
        var t = e.icon_glyph,
            n = e.icon_type;
        return n === o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_ICON_TYPES.GLYPH ? t : null
    }

    function _(e, t) {
        if (e == null) return null;
        for (var n = 0; n < e.length; n++) {
            var r = e[n];
            if (r != null) {
                var o = r.button_type;
                if (o === t) return r
            }
        }
        return null
    }

    function f(e) {
        return u(e) && (e === o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_LAYOUTS.MEDIA_COVER || e === o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_LAYOUTS.MEDIA_COVER_WITH_BOTTOM_BANNER)
    }

    function g(e) {
        if (e == null) return null;
        var t = e.buttons,
            n = e.description,
            r = e.icon,
            a = e.overlay_layout,
            i = e.overlay_type,
            l = e.title;
        return f(a) ? {
            bottomButton: _(t, o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_BUTTON_TYPES.BOTTOM_BUTTON),
            centerButton: _(t, o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_BUTTON_TYPES.CENTER_BUTTON),
            description: n,
            overlayLayout: a,
            overlayType: i,
            rootIconGlyph: p(r),
            title: l
        } : null
    }

    function h(e) {
        return d(s(e)) ? g(e) : null
    }

    function y(e, t) {
        var n = e.banner,
            r = e.buttons,
            a = e.overlay_layout,
            i = e.overlay_type;
        if (!u(a)) return null;
        var l = null,
            s = !1,
            c = !1;
        if (a === o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_LAYOUTS.BOTTOM_BANNER) l = _(r, o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_BUTTON_TYPES.BANNER);
        else if (a === o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_LAYOUTS.MEDIA_COVER) l = _(r, o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_BUTTON_TYPES.POST_REVEAL_BANNER_CTA), s = !t, c = !0;
        else if (a === o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_LAYOUTS.MEDIA_COVER_WITH_BOTTOM_BANNER) {
            var d = _(r, o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_BUTTON_TYPES.POST_REVEAL_BANNER_CTA),
                m = _([n], o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_BUTTON_TYPES.BANNER);
            d != null ? m != null ? l = t ? d : m : (l = d, s = !t, c = !0) : l = m
        }
        if (l == null) return null;
        var g = l,
            h = g.icon,
            y = g.text;
        if (y == null || y === "") return null;
        var C = null,
            b = null;
        return h != null && (b = h.name, C = p(h)), {
            animationInfo: {
                canAnimateSlideIn: c,
                isHidden: s
            },
            bannerButton: l,
            hasMediaCover: f(a),
            iconAltText: b,
            iconGlyph: C,
            overlayLayout: a,
            overlayType: i,
            text: y
        }
    }
    l.getMediaOverlayLayout = e, l.getMediaOverlayType = s, l.isMediaOverlayLayoutSupported = u, l.isMediaOverlayTypeMisinfo = c, l.isMediaOverlayTypeSensitiveContent = d, l.isMediaOverlayTypeNewsworthyContent = m, l.getMediaOverlayMediaCoverInfo = g, l.getLiveMediaOverlayMediaCoverInfo = h, l.getMediaOverlayBottomBannerInfo = y
}), 98)
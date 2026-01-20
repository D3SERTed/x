__d("PolarisMediaHelpers", ["PolarisHasFeedCreationHEIC", "PolarisMediaConstants", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            "image/heic": "image/heic",
            "image/heif": "image/heif"
        },
        s = {
            "image/jpeg": "image/jpeg",
            "image/png": "image/png"
        },
        u = babelHelpers.extends({
            "image/avif": "image/avif",
            "image/jpeg": "image/jpeg",
            "image/png": "image/png"
        }, o("PolarisHasFeedCreationHEIC").hasFeedCreationHEIC() ? e : null);

    function c(e) {
        return Object.prototype.hasOwnProperty.call(u, e == null ? void 0 : e.type)
    }
    var d = {
        "video/mp4": "video/mp4",
        "video/quicktime": "video/quicktime"
    };

    function m(e) {
        var t, n, r;
        return {
            configHeight: (t = e.height) != null ? t : 0,
            configWidth: (n = e.width) != null ? n : 0,
            src: (r = e.url) != null ? r : ""
        }
    }

    function p(e) {
        return e != null ? e.map(function(e) {
            return m(e)
        }) : []
    }

    function _(e) {
        return r("nullthrows")(e.code)
    }

    function f(e) {
        return r("nullthrows")(e.id).split("_")[0]
    }

    function g(e) {
        return e.map(function(e) {
            var t = e.height,
                n = e.url,
                o = e.width;
            return {
                height: r("nullthrows")(t),
                url: r("nullthrows")(n),
                width: r("nullthrows")(o)
            }
        })
    }

    function h(e) {
        var t;
        if (e.media_type === o("PolarisMediaConstants").MediaTypes.CAROUSEL_V2) {
            var n, a = r("nullthrows")(e.carousel_media);
            return g(r("nullthrows")((n = a[0].image_versions2) == null ? void 0 : n.candidates))
        }
        return g(r("nullthrows")((t = e.image_versions2) == null ? void 0 : t.candidates))
    }

    function y(e) {
        var t;
        if (e.media_type === o("PolarisMediaConstants").MediaTypes.CAROUSEL_V2) {
            var n, a = r("nullthrows")(e.carousel_media);
            return g(r("nullthrows")((n = a[0].image_versions2) == null ? void 0 : n.candidates))
        }
        return g(r("nullthrows")((t = e.image_versions2) == null ? void 0 : t.candidates))
    }

    function C(e, t, n) {
        return e == null && [null, "MediaAudience.BESTIES"].includes(t) && !n
    }
    l.IMAGE_MIME_TYPES = u, l.isImageMIMEType = c, l.VIDEO_MIME_TYPES = d, l.getImageResourceFromCandidate = m, l.getImageSrcSet = p, l.getMediaPostCode = _, l.getMediaPostId = f, l.getCandidatesFromImageCandidates = g, l.getImageCandidatesFromMediaItem = h, l.getImageCandidatesFromMediaItemV2 = y, l.shouldShowShareButton = C
}), 98)
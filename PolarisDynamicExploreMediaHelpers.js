__d("PolarisDynamicExploreMediaHelpers", ["IGDSMediaCarouselFilledIcon.react", "PolarisDynamicExploreTypes", "PolarisGenericStrings", "PolarisMediaConstants", "PolarisMediaHelpers", "nullthrows", "react-compiler-runtime", "usePolarisNavigationIconHandler"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            LEFT: "left",
            NONE: "none",
            RIGHT: "right"
        },
        s = {
            ONE_BY_ONE: "one_by_one",
            ONE_BY_TWO: "one_by_two",
            TWO_BY_TWO: "two_by_two"
        };

    function u(t) {
        switch (t) {
            case o("PolarisDynamicExploreTypes").LAYOUT_TYPE.TWO_BY_TWO_LEFT:
                return {
                    position: e.LEFT, size: s.TWO_BY_TWO
                };
            case o("PolarisDynamicExploreTypes").LAYOUT_TYPE.TWO_BY_TWO_RIGHT:
                return {
                    position: e.RIGHT, size: s.TWO_BY_TWO
                };
            case o("PolarisDynamicExploreTypes").LAYOUT_TYPE.ONE_BY_TWO_LEFT:
                return {
                    position: e.LEFT, size: s.ONE_BY_TWO
                };
            case o("PolarisDynamicExploreTypes").LAYOUT_TYPE.ONE_BY_TWO_RIGHT:
                return {
                    position: e.RIGHT, size: s.ONE_BY_TWO
                };
            case o("PolarisDynamicExploreTypes").LAYOUT_TYPE.DYNAMIC_GRID:
                return {
                    position: e.NONE, size: s.ONE_BY_TWO
                };
            default:
                return {
                    position: e.NONE, size: s.ONE_BY_ONE
                }
        }
    }

    function c(e) {
        return e === o("PolarisDynamicExploreTypes").LAYOUT_TYPE.DYNAMIC_GRID ? s.ONE_BY_TWO : s.ONE_BY_ONE
    }

    function d(e) {
        var t;
        if (p(e) === !0) {
            var n, a = r("nullthrows")(e.carousel_media);
            return o("PolarisMediaHelpers").getCandidatesFromImageCandidates(r("nullthrows")((n = a[0].image_versions2) == null ? void 0 : n.candidates))
        }
        return o("PolarisMediaHelpers").getCandidatesFromImageCandidates(r("nullthrows")((t = e.image_versions2) == null ? void 0 : t.candidates))
    }

    function m(e) {
        var t = d(e);
        return t.map(o("PolarisMediaHelpers").getImageResourceFromCandidate)
    }

    function p(e) {
        return e.media_type === o("PolarisMediaConstants").MediaTypes.CAROUSEL_V2
    }

    function _(e) {
        return e.media_type === o("PolarisMediaConstants").MediaTypes.VIDEO
    }

    function f(e) {
        return r("nullthrows")(e.code)
    }

    function g(e) {
        return e.accessibility_caption
    }

    function h(e) {
        var t, n, r;
        return (t = (n = e.caption) == null ? void 0 : n.text) != null ? t : (r = e.media) == null || (r = r.caption) == null ? void 0 : r.text
    }

    function y(e) {
        return r("nullthrows")(e.id).substr(0, e.id.indexOf("_"))
    }

    function C(e) {
        return r("nullthrows")(e.media_type)
    }

    function b(e) {
        return {
            height: r("nullthrows")(e.original_height),
            width: r("nullthrows")(e.original_width)
        }
    }

    function v(e) {
        if (p(e)) {
            var t = r("nullthrows")(e.carousel_media);
            return b(r("nullthrows")(t[0]))
        }
        return b(e)
    }

    function S(e) {
        var t = o("react-compiler-runtime").c(3),
            n = o("usePolarisNavigationIconHandler").usePolarisNavigationIconHandler("Reels", !0);
        if (p(e)) {
            var a;
            return t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
                alt: o("PolarisGenericStrings").MEDIA_CAROUSEL_ALT,
                icon: r("IGDSMediaCarouselFilledIcon.react")
            }, t[0] = a) : a = t[0], a
        } else if (_(e) === !0) {
            var i;
            return t[1] !== n ? (i = {
                alt: o("PolarisGenericStrings").REEL_ICON_ALT,
                icon: n
            }, t[1] = n, t[2] = i) : i = t[2], i
        }
    }
    l.GRID_ITEM_POSITION = e, l.GRID_ITEM_SIZE = s, l.getGridItemPlacement = u, l.getGridFillItemsSize = c, l.getSrcSet = m, l.getIsVideo = _, l.getPostCode = f, l.getAccessibilityCaption = g, l.getPostCaption = h, l.getPostId = y, l.getMediaType = C, l.getDimensionsFromMedia = b, l.getPostDimensions = v, l.useGetPostIcon = S
}), 98)
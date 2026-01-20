__d("PolarisMediaModel", ["PolarisMediaConstants", "PolarisMediaModelBase", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function(e) {
        function t(n) {
            var o;
            return o = e.call(this, n) || this, o.isCarousel() && (o.carousel_media = r("nullthrows")(n.carousel_media).map(function(e) {
                return new t(e)
            })), o
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.isCarousel = function() {
            return this.media_type === o("PolarisMediaConstants").MediaTypes.CAROUSEL_V2 && this.carousel_media != null && this.carousel_media.length > 0
        }, n.isVideo = function() {
            return this.media_type === o("PolarisMediaConstants").MediaTypes.VIDEO
        }, n.getImageCandidates = function() {
            if (this.isCarousel()) {
                var e = this.carousel_media;
                return r("nullthrows")(e)[0].getImageCandidates()
            }
            return r("nullthrows")(this.image_versions2).candidates
        }, n.getDimensions = function() {
            if (this.isCarousel()) {
                var e = this.carousel_media;
                return r("nullthrows")(e)[0].getDimensions()
            }
            return {
                height: r("nullthrows")(this.original_height),
                width: r("nullthrows")(this.original_width)
            }
        }, n.getPostId = function() {
            return r("nullthrows")(this.id).split("_")[0]
        }, t.getImageCandidates = function(t) {
            return t.image_versions2 ? r("nullthrows")(t.image_versions2.candidates).map(function(e) {
                return {
                    height: r("nullthrows")(e.height),
                    url: r("nullthrows")(e.url),
                    width: r("nullthrows")(e.width)
                }
            }) : []
        }, t
    })(r("PolarisMediaModelBase"));
    l.default = e
}), 98)
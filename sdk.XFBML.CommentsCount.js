__d("sdk.XFBML.CommentsCount", ["sdk.DOM", "sdk.XFBML.Comments", "sprintf"], function(e, t, n, r, o, a, i) {
    e = n("sdk.XFBML.Comments").extend({
        constructor: function(t, o, a, i) {
            r("sdk.DOM").addCss(t, "fb_comments_count_zero"), i.count = 1, this.parent(t, o, "comments", i), this.subscribe("xd.comment_count", function(e) {
                e = c("JSON", "parse", !1, e.data), r("sdk.DOM").html(t, n("sprintf")('<span class="fb_comments_count">%s</span>', e.count)), e.count > 0 && r("sdk.DOM").removeCss(t, "fb_comments_count_zero"), r("sdk.DOM").removeCss(t, "fb_iframe_widget")
            })
        }
    }), t = e, i.default = t
}, 98)
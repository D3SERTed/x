__d("sdk.cp.Animation", ["sdk.DOM", "sdk.UA", "sdk.cp.Constants"], function(e, t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        if (e) {
            var t = r("sdk.DOM").getAttr(e, n("sdk.cp.Constants").attribute.alignment);
            e = r("sdk.DOM").getAttr(e, n("sdk.cp.Constants").attribute.mobilePath);
            var o = n("sdk.UA").mobile(),
                a;
            if (o) switch (e) {
                case n("sdk.cp.Constants").path.landingPage:
                    return "fb_mpn_mobile_landing_page_slide_up";
                case n("sdk.cp.Constants").path.welcomePage:
                case n("sdk.cp.Constants").path.bubble:
                case n("sdk.cp.Constants").path.itp:
                    return null;
                default:
                    return "fb_mpn_mobile_bounce_in"
            } else switch (t) {
                case "left":
                    a = "fb_customer_chat_bounce_in_from_left";
                    break;
                case "right":
                default:
                    a = "fb_customer_chat_bounce_in_v2"
            }
            return a
        }
    }

    function t(e) {
        if (e) {
            var t = r("sdk.DOM").getAttr(e, n("sdk.cp.Constants").attribute.alignment);
            e = r("sdk.DOM").getAttr(e, n("sdk.cp.Constants").attribute.mobilePath);
            var o = n("sdk.UA").mobile(),
                a;
            if (o) switch (e) {
                case n("sdk.cp.Constants").path.landingPage:
                    return t === "left" ? "fb_mpn_mobile_landing_page_slide_out_from_left" : "fb_mpn_mobile_landing_page_slide_out";
                case n("sdk.cp.Constants").path.bubble:
                    return "fb_mpn_mobile_bounce_out_v2";
                default:
                    return "fb_mpn_mobile_bounce_out"
            } else switch (t) {
                case "left":
                    a = "fb_customer_chat_bounce_out_from_left";
                    break;
                case "right":
                default:
                    a = "fb_customer_chat_bounce_out_v2"
            }
            return a
        }
    }
    i.iframeBounceInAnimation = e, i.iframeBounceOutAnimation = t
}, 98)
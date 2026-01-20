__d("sdk.MBasicInitializer", ["UrlMap", "sdk.DOM", "sdk.Runtime", "sdk.UA", "sdk.URI", "sdk.fbt"], function(l, t, n, r, o, a, i) {
    var e = function() {
        function e(e) {
            if (e) {
                var t = e.parentNode;
                if (t) {
                    var o = r("sdk.DOM").getAttr(e, "href") || window.location.href,
                        a = new(n("sdk.URI"))(r("UrlMap").resolve("m"));
                    a.setPath("/dialog/share"), a.addQueryData("href", encodeURI(o)), a.addQueryData("app_id", n("sdk.Runtime").getClientID()), a.addQueryData("mbasic_link", 1), o = document.createElement("a"), o.style = "display:inline-block; zoom:1;", o.textContent = n("sdk.fbt")._("Share to Facebook"), o.setAttribute("href", a.toString()), o.setAttribute("target", "_blank"), t.insertBefore(o, e), t.removeChild(e)
                }
            }
        }
        c("Array", "from", !1, document.getElementsByTagName("fb:share-button")).forEach(function(t) {
            return e(t)
        }), c("Array", "from", !1, document.getElementsByClassName("fb-share-button")).forEach(function(t) {
            return e(t)
        })
    };

    function l() {
        n("sdk.UA").mBasic() && e()
    }
    i.init = l
}, 98)
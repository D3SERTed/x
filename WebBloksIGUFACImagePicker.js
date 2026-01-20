__d("WebBloksIGUFACImagePicker", ["CometImage.react", "PolarisIGCoreButton.react", "PolarisImageFileForm.react", "Promise", "WebBloksComponentContext", "err", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useState,
        d = 1024,
        m = {
            image: {
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
                font: "xln7xf2",
                fontSize: "xk390pu",
                marginTop: "xdj266r",
                marginInlineEnd: "x14z9mp",
                marginInlineStart: "x1lziwak",
                marginBottom: "x1yztbdb",
                maxWidth: "x193iq5w",
                objectFit: "x19kjcj4",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                verticalAlign: "x11njtxf",
                $$css: !0
            }
        };

    function p(t, o) {
        return o === void 0 && (o = d), new(e || (e = n("Promise")))(function(e, n) {
            var a = new Image;
            a.onload = function() {
                var n = document.createElement("canvas"),
                    r = a.width,
                    i = a.height;
                (r > o || i > o) && (r > i ? (i *= o / r, r = o) : (r *= o / i, i = o)), n.width = r, n.height = i;
                var l = n.getContext("2d");
                l.drawImage(a, 0, 0, r, i), n.toBlob(function(n) {
                    var r = new File([n], t.name, {
                        type: "image/jpeg"
                    });
                    e(r)
                }, t.type)
            }, a.onerror = function() {
                n(r("err")("Failed to load image for resizing"))
            }, a.src = URL.createObjectURL(t)
        })
    }

    function _(t, r, o, a, i) {
        if (t.length === 0) return r(null), new(e || (e = n("Promise")))(function(e) {
            return e(o(""))
        });
        var l = t[0];
        return i != null && i ? p(l, a != null ? a : d).then(function(e) {
            return r(e), e
        }).then(g).then(o) : (r(l), g(l).then(o))
    }

    function f(e) {
        return e == null ? null : u.jsx(r("CometImage.react"), {
            alt: "",
            src: window.URL.createObjectURL(e),
            xstyle: m.image
        })
    }
    f.displayName = f.name + " [from " + i.id + "]";

    function g(t) {
        return new(e || (e = n("Promise")))(function(e, n) {
            var o = new FileReader;
            o.readAsArrayBuffer(t), o.onload = function() {
                if (o.result instanceof ArrayBuffer) {
                    for (var t = new Uint8Array(o.result), a = "", i = 0; i < t.byteLength; i++) a += String.fromCharCode(t[i]);
                    e(window.btoa(a))
                } else n(r("err")("FileReader returned unexpected result."))
            }, o.onerror = function() {
                n(o.error)
            }
        })
    }

    function h(e) {
        var t, n, a = e.node,
            i = a.getValues(),
            l = o("WebBloksComponentContext").useWebBloksContext(),
            s = c(null),
            d = s[0],
            m = s[1],
            p = f(d),
            g = function(t) {
                var e = a.getExpression("on_image_changed");
                e != null && l.executeCatch(a, e, [l, t, l.bloksContext])
            };
        return u.jsxs("div", {
            "data-bloks-name": a.styleId,
            children: [p, u.jsx(o("PolarisImageFileForm.react").ImageFileForm, {
                acceptMimeTypes: ["image/*"],
                onFileChange: function(t) {
                    return _(t, m, g, i.max_image_size, i.resize_image)
                },
                children: u.jsx(r("PolarisIGCoreButton.react"), {
                    borderless: !0,
                    fullWidth: !0,
                    children: d === null ? (t = i.upload_photo_text_string) != null ? t : "Upload a photo" : (n = i.choose_another_photo_text_string) != null ? n : "Choose another photo"
                })
            })]
        })
    }
    h.displayName = h.name + " [from " + i.id + "]", l.default = h
}), 98)
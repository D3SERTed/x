__d("PolarisRecaptcha", ["ConstUriUtils", "ExecutionEnvironment", "PolarisIGTheme.react", "PolarisLocales", "XFBSbxReCaptchaV2IframeControllerRouteBuilder", "keyMirror", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useEffect,
        d = r("keyMirror")({
            CAPTCHA_SOLVED: null,
            GET_ORIGIN: null,
            RESIZE_IFRAME: null
        }),
        m = function() {
            return null
        },
        p = {
            init: function(t, n, r) {
                var e = document.getElementById(t),
                    o = document.getElementById(n);
                e === null || !(o instanceof HTMLInputElement) || p.initWithElement(e, o, r)
            },
            initWithElement: function(t, n, r) {
                window.addEventListener("message", e);

                function e(e) {
                    var i = e.origin.match(/\w+\.\w{2,3}$/);
                    if (!(i === null || i[0] !== "fbsbx.com")) {
                        var l = a(e.data);
                        if (l != null) {
                            var s = {
                                height: t.scrollHeight
                            };
                            switch (l.type) {
                                case d.RESIZE_IFRAME:
                                    s = l.size;
                                    break;
                                case d.CAPTCHA_SOLVED:
                                    n.value = l.token, r(l.token);
                                    break;
                                case d.GET_ORIGIN:
                                    e.source.postMessage({}, e.origin);
                                    break;
                                default:
                                    return
                            }
                            o(s)
                        }
                    }
                }

                function o(e) {
                    t.style.height = e.height + "px"
                }

                function a(e) {
                    if (e == null || typeof e != "object") return null;
                    if (e.type === d.RESIZE_IFRAME) {
                        var t = e.size;
                        if (typeof t == "object" && t !== null && Object.prototype.hasOwnProperty.call(t, "height") && typeof t.height == "number") return {
                            size: {
                                height: t.height
                            },
                            type: d.RESIZE_IFRAME
                        }
                    } else {
                        if (e.type === d.CAPTCHA_SOLVED && typeof e.token == "string") return {
                            token: e.token,
                            type: d.CAPTCHA_SOLVED
                        };
                        if (e.type === d.GET_ORIGIN) return {
                            type: d.GET_ORIGIN
                        }
                    }
                    return null
                }
            }
        };

    function _() {
        return "https://www.fbsbx.com"
    }
    if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
        var f = r("PolarisLocales").locale,
            g = {
                lang: f
            };
        window.recaptchaOptions = g, m = function(t) {
            var e = t.onChange;
            c(function() {
                p.init("recaptcha-iframe", "recaptcha-input", e)
            }, void 0);
            var n = {
                __cci: "ig_captcha_iframe",
                compact: !1,
                locale: f,
                referer: encodeURIComponent(window.origin)
            };
            return u.jsxs(u.Fragment, {
                children: [u.jsx("input", {
                    id: "recaptcha-input",
                    type: "hidden"
                }), u.jsx(o("PolarisIGTheme.react").IGThemeContext.Consumer, {
                    children: function(t) {
                        var e = t.getTheme();
                        e === o("PolarisIGTheme.react").IGTheme.Dark && (n.dark_mode = !0);
                        var a = r("XFBSbxReCaptchaV2IframeControllerRouteBuilder").buildUri(n).qualifyDomain(o("ConstUriUtils").getUri(_()));
                        return u.jsx("iframe", {
                            frameBorder: "0",
                            id: "recaptcha-iframe",
                            method: "get",
                            referrerPolicy: "no-referrer",
                            sandbox: "allow-same-origin allow-scripts allow-popups",
                            scrolling: "no",
                            src: a,
                            title: "Google Recaptcha v2",
                            width: "304dp"
                        })
                    }
                })]
            })
        }
    }
    var h = m;
    l.default = h
}), 98)
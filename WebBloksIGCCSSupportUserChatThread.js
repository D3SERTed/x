__d("WebBloksIGCCSSupportUserChatThread", ["URI", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react"));

    function c(t) {
        var n = t.node,
            a = n.get("thread_key"),
            i = n.get("user_id"),
            l = n.get("access_token"),
            s = n.get("uri"),
            c;
        if (s) c = new(e || (e = r("URI")))(s);
        else {
            var d = "/support/chat/embed/ig/";
            c = new(e || (e = r("URI")))(d).addQueryData({
                thread_key: a,
                user_id: i
            }), l && c.addQueryData({
                nonce: l
            })
        }
        var m = window.innerHeight;
        return u.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
            flexGrow: 1
        }), {
            "data-bloks-name": n.styleId,
            children: u.jsx("iframe", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
                flexGrow: 1,
                pointerEvents: "auto"
            }), {
                frameBorder: "0",
                height: m - 38 - 30,
                id: "support-chat-thread-iframe",
                method: "get",
                sandbox: "allow-same-origin allow-scripts allow-popups",
                scrolling: "yes",
                src: c.toString(),
                title: "Support User Chat Thread"
            }))
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)
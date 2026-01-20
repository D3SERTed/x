__d("sdk.Canvas.Plugin", ["Log", "sdk.Runtime", "sdk.UA", "sdk.api"], function(f, g, n, r, h, a, i) {
    var e = "CLSID:D27CDB6E-AE6D-11CF-96B8-444553540000",
        t = "CLSID:444785F1-DE89-4295-863A-D46C3A781394",
        o = null;
    a = n("sdk.UA").osx() && n("sdk.UA").osx.getVersionParts();
    var l = !(a && a[0] > 10 && a[1] > 10 && (n("sdk.UA").chrome() >= 31 || n("sdk.UA").webkit() >= 537.71 || n("sdk.UA").firefox() >= 25));

    function s(e) {
        e._hideunity_savedstyle = {}, e._hideunity_savedstyle.left = e.style.left, e._hideunity_savedstyle.position = e.style.position, e._hideunity_savedstyle.width = e.style.width, e._hideunity_savedstyle.height = e.style.height, e.style.left = "-10000px", e.style.position = "absolute", e.style.width = "1px", e.style.height = "1px"
    }

    function u(e) {
        e._hideunity_savedstyle && (e.style.left = e._hideunity_savedstyle.left, e.style.position = e._hideunity_savedstyle.position, e.style.width = e._hideunity_savedstyle.width, e.style.height = e._hideunity_savedstyle.height)
    }

    function d(e) {
        e._old_visibility = e.style.visibility, e.style.visibility = "hidden"
    }

    function m(e) {
        e.style.visibility = e._old_visibility || "", delete e._old_visibility
    }

    function p(t) {
        var n = t.type ? t.type.toLowerCase() : null;
        if (n = n === "application/x-shockwave-flash" || t.classid && t.classid.toUpperCase() == e, !n || (n = /opaque|transparent/i, n.test(t.getAttribute("wmode")))) return !1;
        for (var r = 0; r < t.childNodes.length; r++) {
            var o = t.childNodes[r];
            if (/param/i.test(o.nodeName) && /wmode/i.test(o.name) && n.test(o.value)) return !1
        }
        return !0
    }

    function _(e) {
        var n = e.type ? e.type.toLowerCase() : null;
        return n === "application/vnd.unity" || e.classid && e.classid.toUpperCase() == t
    }

    function f(e) {
        var t = c("Array", "from", !1, window.document.getElementsByTagName("object"));
        t = t.concat(c("Array", "from", !1, window.document.getElementsByTagName("embed")));
        var a = !1,
            i = !1;
        t.forEach(function(t) {
            var n = p(t),
                c = l && _(t);
            if (!(!n && !c))
                if (a = a || n, i = i || c, c = function() {
                        e.state === "opened" ? n ? d(t) : s(t) : n ? m(t) : u(t)
                    }, o) {
                    r("Log").info("Calling developer specified callback");
                    var f = {
                        state: e.state,
                        elem: t
                    };
                    o(f), window.setTimeout(c, 200)
                } else c()
        }), Math.random() <= 1 / 1e3 && (t = {
            unity: i,
            flash: a
        }, n("sdk.api")(n("sdk.Runtime").getClientID() + "/occludespopups", "post", t))
    }

    function g() {
        d(), s()
    }

    function h() {
        m(), u()
    }
    a = {
        _setHidePluginCallback: function(t) {
            o = t
        },
        hidePluginCallback: f,
        hidePluginElement: g,
        showPluginElement: h
    }, f = a, i.default = f
}, 98)
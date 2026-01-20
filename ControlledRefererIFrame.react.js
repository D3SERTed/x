__d("ControlledRefererIFrame.react", ["ControlledReferer", "ControlledRefererIFrameConfig", "SecurePostMessage", "StaticContainer.react", "TrustedTypesNoOpPolicy_DO_NOT_USE", "URI", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["src", "onFrameRender", "onBeforeFrameRender", "useTrustedHtml"],
        s, u, c = u || (u = o("react")),
        d = (function(t) {
            function n() {
                return t.apply(this, arguments) || this
            }
            babelHelpers.inheritsLoose(n, t);
            var a = n.prototype;
            return a.mountFrameRef = function(t) {
                this.frame = t
            }, a.updateFrame = function() {
                var e = this,
                    t = this.frame;
                t && (this.props.onBeforeFrameRender && this.props.onBeforeFrameRender(this.props), o("ControlledReferer").shouldUseFacebookReferer(t, function() {
                    var n = t.contentWindow.document;
                    n.body.innerHTML = r("TrustedTypesNoOpPolicy_DO_NOT_USE").createHTML('\n        <form method="GET" id="theform"></form>\n        ' + o("ControlledRefererIFrameConfig").additional_markup + "\n      ");
                    var a = new(s || (s = r("URI")))(e.props.src).qualify(),
                        i = n.getElementById("theform");
                    i.action = a.toString();
                    var l = a.getQueryData(),
                        u = new Map;
                    for (var c in l)
                        if (Object.prototype.hasOwnProperty.call(l, c)) {
                            var d = l[c];
                            if (typeof d == "object" && !Array.isArray(d))
                                for (var m in d) Object.prototype.hasOwnProperty.call(d, m) && u.set(c + "[" + m + "]", d[m]);
                            else u.set(c, d)
                        } var p = function() {
                        var e = _[0],
                            t = _[1];
                        if (Array.isArray(t)) t.forEach(function(t) {
                            var r = n.createElement("input");
                            r.name = e + "[]", r.setAttribute("value", t), r.autocomplete = "off", r.type = "hidden", i.appendChild(r)
                        });
                        else {
                            var r = n.createElement("input");
                            r.name = e, r.setAttribute("value", t), r.autocomplete = "off", r.type = "hidden", i.appendChild(r)
                        }
                    };
                    for (var _ of u) p();
                    var f = n.createElement("iframe");
                    f.frameborder = 0, f.width = f.height = "1", f.onload = function() {
                        return n.getElementById("theform").submit()
                    }, n.body.appendChild(f), e.props.onFrameRender && e.props.onFrameRender(e.props)
                }))
            }, a.componentDidMount = function() {
                this.updateFrame()
            }, a.componentDidUpdate = function(t) {
                t.src !== this.props.src && this.updateFrame()
            }, a.UNSAFE_componentWillReceiveProps = function(t) {
                var e = this.frame;
                e && (t.width !== this.props.width || t.height !== this.props.height) && (t.width != null && (e.width = "" + t.width), t.height != null && (e.height = "" + t.height))
            }, a.render = function() {
                var t = this,
                    n = this.props,
                    o = n.src,
                    a = n.onFrameRender,
                    i = n.onBeforeFrameRender,
                    l = n.useTrustedHtml,
                    s = babelHelpers.objectWithoutPropertiesLoose(n, e);
                return c.jsx(r("StaticContainer.react"), {
                    children: c.jsx("iframe", babelHelpers.extends({}, s, {
                        ref: function(n) {
                            return t.mountFrameRef(n)
                        }
                    }))
                })
            }, a.postMessage = function(t, n) {
                this.frame && r("SecurePostMessage").sendMessageToSpecificOrigin(this.frame.contentWindow, t, n)
            }, n
        })(c.PureComponent);
    l.default = d
}), 98)
__d("PolarisImageFileForm.react", ["fbt", "PolarisUA", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = s._( /*BTDS*/ "There was a problem opening the camera. Try again."),
        d = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.$2 = function() {
                    t.selectFile()
                }, t.$3 = function(e) {
                    var n = e.target.files;
                    t.props.onFileChange(n)
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.selectFile = function() {
                this.$1 && (this.$1.value = "", this.$1.click())
            }, n.render = function() {
                var e = this,
                    t = o("PolarisUA").isChromeWithBuggyInputFile() ? void 0 : this.props.acceptMimeTypes.join(",");
                return u.jsxs("form", {
                    className: this.props.className,
                    encType: "multipart/form-data",
                    method: "POST",
                    onClick: this.$2,
                    role: "presentation",
                    children: [this.props.children, u.jsx("input", {
                        accept: t,
                        capture: this.props.capture,
                        className: "x1s85apg",
                        multiple: this.props.multiple,
                        onChange: this.$3,
                        ref: function(n) {
                            return e.$1 = n
                        },
                        type: "file"
                    })]
                })
            }, t
        })(u.Component);
    d.defaultProps = {
        acceptMimeTypes: ["image/*"],
        capture: !1,
        multiple: !1
    }, l.IMAGE_FORM_ERROR = c, l.ImageFileForm = d
}), 226)
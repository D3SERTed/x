__d("WebBloksIGOpenMediaPicker", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t, n, r, o, a) {
        var i = document.createElement("input");
        i.type = "file", i.accept = "image/*,", i.multiple = !1, i.style.display = "none", i.addEventListener("change", function(r) {
            var a = r.target;
            if (a instanceof HTMLInputElement) {
                var l = a.files;
                if (l && l.length > 0) {
                    var s = l[0];
                    if (o > 0) {
                        e.executeCatch(t, [URL.createObjectURL(s)]);
                        return
                    }
                } else e.executeCatch(n, []);
                document.body.removeChild(i)
            }
        }), i.addEventListener("cancel", function() {
            e.executeCatch(n, []), document.body.removeChild(i)
        }), document.body.appendChild(i), i.click()
    }
    i.default = e
}), 66)
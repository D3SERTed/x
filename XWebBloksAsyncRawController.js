__d("XWebBloksAsyncRawController", ["XController"], (function(t, n, r, o, a, i) {
    a.exports = n("XController").create("/async/wbloks/fetch/", {
        appid: {
            type: "String",
            required: !0
        },
        params: {
            type: "String"
        },
        type: {
            type: "Enum",
            required: !0,
            enumType: 1
        },
        debug_tooling_metadata_token: {
            type: "String"
        }
    })
}), null)
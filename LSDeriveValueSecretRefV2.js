__d("LSDeriveValueSecretRefV2", ["LSArrayGetObjectAt", "LSBase64Encode.nop", "LSCreateDerivedKeys.nop", "LSGetBlobFromString.nop", "LSLogMebClientEvent.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(o) {
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][deriveValueSecretRefV2] Beginning execution."), r[1] = t.i64.of_float(Date.now()), r[2] = e[2].get("message_payload_encryption_keys"), r[3] = r[2].get("encryption_version"), r[4] = r[2].get("epoch_anon_id"), r[5] = r[2].get("epoch_root_key"), r[6] = r[2].get("payload_key"), r[7] = t.createArray(), r[41] = (r[7].push(t.i64.cast([0, 6])), r[7]), t.nativeOperation(n("LSGetBlobFromString.nop"), "epoch_anon_id_debug").then(function(e) {
                    var t;
                    return t = e, r[8] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSCreateDerivedKeys.nop"), r[8], void 0, r[4], r[7]).then(function(e) {
                    var t;
                    return t = e, r[9] = t[0], t
                })
            }, function(e) {
                return r[9] ? r[10] = !1 : r[10] = !0, r[10] ? t.resolve(r[11] = "") : t.sequence([function(e) {
                    return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[9], t.i64.cast([0, 0])).then(function(e) {
                        var t;
                        return t = e, r[41] = t[0], r[42] = t[1], t
                    })
                }, function(e) {
                    return t.nativeOperation(n("LSBase64Encode.nop"), r[41]).then(function(e) {
                        var t;
                        return t = e, r[43] = t[0], t
                    })
                }, function(e) {
                    return r[11] = r[43] == null ? "" : r[43]
                }])
            }, function(e) {
                return r[12] = t.createArray(), r[41] = (r[12].push(t.i64.cast([0, 6])), r[12]), t.nativeOperation(n("LSGetBlobFromString.nop"), "epoch_root_key_debug").then(function(e) {
                    var t;
                    return t = e, r[13] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSCreateDerivedKeys.nop"), r[13], void 0, r[5], r[12]).then(function(e) {
                    var t;
                    return t = e, r[14] = t[0], t
                })
            }, function(e) {
                return r[14] ? r[15] = !1 : r[15] = !0, r[15] ? t.resolve(r[16] = "") : t.sequence([function(e) {
                    return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[14], t.i64.cast([0, 0])).then(function(e) {
                        var t;
                        return t = e, r[41] = t[0], r[42] = t[1], t
                    })
                }, function(e) {
                    return t.nativeOperation(n("LSBase64Encode.nop"), r[41]).then(function(e) {
                        var t;
                        return t = e, r[43] = t[0], t
                    })
                }, function(e) {
                    return r[16] = r[43] == null ? "" : r[43]
                }])
            }, function(e) {
                return r[17] = t.createArray(), r[41] = (r[17].push(t.i64.cast([0, 6])), r[17]), t.nativeOperation(n("LSGetBlobFromString.nop"), "message_key_debug").then(function(e) {
                    var t;
                    return t = e, r[18] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSCreateDerivedKeys.nop"), r[18], void 0, r[6], r[17]).then(function(e) {
                    var t;
                    return t = e, r[19] = t[0], t
                })
            }, function(e) {
                return r[19] ? r[20] = !1 : r[20] = !0, r[20] ? t.resolve(r[21] = "") : t.sequence([function(e) {
                    return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[19], t.i64.cast([0, 0])).then(function(e) {
                        var t;
                        return t = e, r[41] = t[0], r[42] = t[1], t
                    })
                }, function(e) {
                    return t.nativeOperation(n("LSBase64Encode.nop"), r[41]).then(function(e) {
                        var t;
                        return t = e, r[43] = t[0], t
                    })
                }, function(e) {
                    return r[21] = r[43] == null ? "" : r[43]
                }])
            }, function(e) {
                return t.nativeOperation(n("LSBase64Encode.nop"), r[5]).then(function(e) {
                    var t;
                    return t = e, r[22] = t[0], t
                })
            }, function(o) {
                return t.nativeOperation(n("LSGetBlobFromString.nop"), [r[22] == null ? "" : r[22], e[0]].join("")).then(function(e) {
                    var t;
                    return t = e, r[23] = t[0], t
                })
            }, function(e) {
                return r[24] = t.createArray(), r[41] = (r[24].push(t.i64.cast([0, 6])), r[24]), t.nativeOperation(n("LSGetBlobFromString.nop"), "epoch_root_key_thread_id_debug").then(function(e) {
                    var t;
                    return t = e, r[25] = t[0], t
                })
            }, function(e) {
                return t.nativeOperation(n("LSCreateDerivedKeys.nop"), r[25], void 0, r[23], r[24]).then(function(e) {
                    var t;
                    return t = e, r[26] = t[0], t
                })
            }, function(e) {
                return r[26] ? r[27] = !1 : r[27] = !0, r[27] ? t.resolve(r[28] = "") : t.sequence([function(e) {
                    return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[26], t.i64.cast([0, 0])).then(function(e) {
                        var t;
                        return t = e, r[41] = t[0], r[42] = t[1], t
                    })
                }, function(e) {
                    return t.nativeOperation(n("LSBase64Encode.nop"), r[41]).then(function(e) {
                        var t;
                        return t = e, r[43] = t[0], t
                    })
                }, function(e) {
                    return r[28] = r[43] == null ? "" : r[43]
                }])
            }, function(e) {
                return r[29] = ":", t.blobs.neq(r[5], void 0) ? t.sequence([function(e) {
                    return r[41] = t.createArray(), r[47] = (r[41].push(t.i64.cast([0, 18])), r[41]), t.nativeOperation(n("LSCreateDerivedKeys.nop"), t.blob("bWViL2RlYnVnL2ZpbmdlcnByaW50L01FQkVwb2NoUm9vdEtleQ=="), void 0, r[5], r[41]).then(function(e) {
                        var t;
                        return t = e, r[42] = t[0], t
                    })
                }, function(e) {
                    return r[42] !== void 0 ? t.sequence([function(e) {
                        return r[47] = t.i64.of_int32(r[42].length), t.i64.ge(r[47], t.i64.cast([0, 1])) ? t.sequence([function(e) {
                            return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[42], t.i64.cast([0, 0])).then(function(e) {
                                var t;
                                return t = e, r[49] = t[0], r[50] = t[1], t
                            })
                        }, function(e) {
                            return r[48] = r[49]
                        }]) : t.sequence([function(e) {
                            return (function(e) {
                                t.logger(e).mustfix(e)
                            })("[EncryptedBackups][MEBFingerprint] CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM."), r[50] = "CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM.", (function(e) {
                                t.logger(e).mustfix(e)
                            })(["[EncryptedBackups][MEBFingerprint] ", "", r[50]].join("")), r[49] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBFingerprint", r[50], r[49], t.i64.cast([0, 3]))
                        }, function(e) {
                            return r[48] = void 0
                        }])
                    }, function(e) {
                        return r[43] = r[48]
                    }]) : t.sequence([function(e) {
                        return (function(e) {
                            t.logger(e).mustfix(e)
                        })("[EncryptedBackups][MEBFingerprint] CreateDerivedKeys returned null. This should never happen; aborting dasm VM."), r[48] = "CreateDerivedKeys returned null. This should never happen; aborting dasm VM.", (function(e) {
                            t.logger(e).mustfix(e)
                        })(["[EncryptedBackups][MEBFingerprint] ", "", r[48]].join("")), r[47] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBFingerprint", r[48], r[47], t.i64.cast([0, 3]))
                    }, function(e) {
                        return r[43] = void 0
                    }])
                }, function(e) {
                    return t.blobs.neq(r[43], void 0) ? r[44] = !0 : r[44] = !1, r[44] || ((function(e) {
                        t.logger(e).mustfix(e)
                    })("LS::assert is failed. Attempting to coerce a null value to nonnull."), t.throw("LS::assert is failed. Attempting to coerce a null value to nonnull.")), t.nativeOperation(n("LSBase64Encode.nop"), r[43]).then(function(e) {
                        var t;
                        return t = e, r[45] = t[0], t
                    })
                }, function(e) {
                    return r[45] !== void 0 ? r[46] = r[45] : r[46] = "encodingfailed", r[30] = r[46]
                }]) : t.resolve(r[30] = "null")
            }, function(e) {
                return t.nativeOperation(n("LSBase64Encode.nop"), r[4]).then(function(e) {
                    var t;
                    return t = e, r[31] = t[0], t
                })
            }, function(o) {
                return r[32] = new t.Map, r[32].set("encryption_version", r[3]), r[32].set("epoch_anon_id", r[31] == null ? "" : r[31]), r[32].set("message_encryption_values", [r[11], r[29], r[16], r[29], r[21], r[29], r[28]].join("")), r[32].set("root_key_fingerprint", r[30]), r[32].set("backup_id", e[1]), r[33] = t.toJSON(r[32]), r[34] = new t.Map, r[34].set("value_secret_ref", r[33]), r[35] = t.i64.of_float(Date.now()), r[36] = t.i64.random(), r[38] = "Finishing execution. Execution time: ", r[39] = t.i64.to_string(t.i64.sub(r[35], r[0])), r[40] = " ms", r[37] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][deriveValueSecretRefV2] ", r[37], r[38], r[37], r[39], r[37], r[40]].join("")), t.i64.eq(t.i64.mod_(r[36], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[41] = ",", r[42] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "deriveValueSecretRefV2", [r[38], r[41], r[39], r[41], r[40]].join(""), r[42], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var t;
                return t = [r[34], void 0], o[0] = t[0], o[1] = t[1], t
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsDeriveValueSecretRefV2StoredProcedure", e.__tables__ = [], a.exports = e
}), null)
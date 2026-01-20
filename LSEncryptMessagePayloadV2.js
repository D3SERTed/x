__d("LSEncryptMessagePayloadV2", ["LSArrayGetObjectAt", "LSBase64Encode.nop", "LSCreateDerivedKeys.nop", "LSGetBlobFromString.nop", "LSLogMebClientEvent.nop", "LSSymmetricEncryptionCreateEncryptedString.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(o) {
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][encryptMessagePayloadV2] Beginning execution."), r[1] = t.i64.of_float(Date.now()), r[2] = e[2].get("message_payload_encryption_keys"), r[3] = r[2].get("payload_key"), t.nativeOperation(n("LSSymmetricEncryptionCreateEncryptedString.nop"), r[3], t.blobs.of_string(["message_thread", "_", e[1]].join("")), e[3]).then(function(e) {
                    var t;
                    return t = e, r[4] = t[0], t
                })
            }, function(o) {
                var a;
                return r[4] !== void 0 ? t.sequence([function(e) {
                    return r[13] = r[2].get("encryption_version"), r[14] = r[2].get("epoch_anon_id"), r[15] = r[2].get("epoch_root_key"), r[16] = r[2].get("payload_key"), r[17] = t.createArray(), r[45] = (r[17].push(t.i64.cast([0, 6])), r[17]), t.nativeOperation(n("LSGetBlobFromString.nop"), "epoch_anon_id_debug").then(function(e) {
                        var t;
                        return t = e, r[18] = t[0], t
                    })
                }, function(e) {
                    return t.nativeOperation(n("LSCreateDerivedKeys.nop"), r[18], void 0, r[14], r[17]).then(function(e) {
                        var t;
                        return t = e, r[19] = t[0], t
                    })
                }, function(e) {
                    return r[19] ? r[20] = !1 : r[20] = !0, r[20] ? t.resolve(r[21] = "") : t.sequence([function(e) {
                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[19], t.i64.cast([0, 0])).then(function(e) {
                            var t;
                            return t = e, r[45] = t[0], r[46] = t[1], t
                        })
                    }, function(e) {
                        return t.nativeOperation(n("LSBase64Encode.nop"), r[45]).then(function(e) {
                            var t;
                            return t = e, r[47] = t[0], t
                        })
                    }, function(e) {
                        return r[21] = r[47] == null ? "" : r[47]
                    }])
                }, function(e) {
                    return r[22] = t.createArray(), r[45] = (r[22].push(t.i64.cast([0, 6])), r[22]), t.nativeOperation(n("LSGetBlobFromString.nop"), "epoch_root_key_debug").then(function(e) {
                        var t;
                        return t = e, r[23] = t[0], t
                    })
                }, function(e) {
                    return t.nativeOperation(n("LSCreateDerivedKeys.nop"), r[23], void 0, r[15], r[22]).then(function(e) {
                        var t;
                        return t = e, r[24] = t[0], t
                    })
                }, function(e) {
                    return r[24] ? r[25] = !1 : r[25] = !0, r[25] ? t.resolve(r[26] = "") : t.sequence([function(e) {
                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[24], t.i64.cast([0, 0])).then(function(e) {
                            var t;
                            return t = e, r[45] = t[0], r[46] = t[1], t
                        })
                    }, function(e) {
                        return t.nativeOperation(n("LSBase64Encode.nop"), r[45]).then(function(e) {
                            var t;
                            return t = e, r[47] = t[0], t
                        })
                    }, function(e) {
                        return r[26] = r[47] == null ? "" : r[47]
                    }])
                }, function(e) {
                    return r[27] = t.createArray(), r[45] = (r[27].push(t.i64.cast([0, 6])), r[27]), t.nativeOperation(n("LSGetBlobFromString.nop"), "message_key_debug").then(function(e) {
                        var t;
                        return t = e, r[28] = t[0], t
                    })
                }, function(e) {
                    return t.nativeOperation(n("LSCreateDerivedKeys.nop"), r[28], void 0, r[16], r[27]).then(function(e) {
                        var t;
                        return t = e, r[29] = t[0], t
                    })
                }, function(e) {
                    return r[29] ? r[30] = !1 : r[30] = !0, r[30] ? t.resolve(r[31] = "") : t.sequence([function(e) {
                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[29], t.i64.cast([0, 0])).then(function(e) {
                            var t;
                            return t = e, r[45] = t[0], r[46] = t[1], t
                        })
                    }, function(e) {
                        return t.nativeOperation(n("LSBase64Encode.nop"), r[45]).then(function(e) {
                            var t;
                            return t = e, r[47] = t[0], t
                        })
                    }, function(e) {
                        return r[31] = r[47] == null ? "" : r[47]
                    }])
                }, function(e) {
                    return t.nativeOperation(n("LSBase64Encode.nop"), r[15]).then(function(e) {
                        var t;
                        return t = e, r[32] = t[0], t
                    })
                }, function(o) {
                    return t.nativeOperation(n("LSGetBlobFromString.nop"), [r[32] == null ? "" : r[32], e[1]].join("")).then(function(e) {
                        var t;
                        return t = e, r[33] = t[0], t
                    })
                }, function(e) {
                    return r[34] = t.createArray(), r[45] = (r[34].push(t.i64.cast([0, 6])), r[34]), t.nativeOperation(n("LSGetBlobFromString.nop"), "epoch_root_key_thread_id_debug").then(function(e) {
                        var t;
                        return t = e, r[35] = t[0], t
                    })
                }, function(e) {
                    return t.nativeOperation(n("LSCreateDerivedKeys.nop"), r[35], void 0, r[33], r[34]).then(function(e) {
                        var t;
                        return t = e, r[36] = t[0], t
                    })
                }, function(e) {
                    return r[36] ? r[37] = !1 : r[37] = !0, r[37] ? t.resolve(r[38] = "") : t.sequence([function(e) {
                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[36], t.i64.cast([0, 0])).then(function(e) {
                            var t;
                            return t = e, r[45] = t[0], r[46] = t[1], t
                        })
                    }, function(e) {
                        return t.nativeOperation(n("LSBase64Encode.nop"), r[45]).then(function(e) {
                            var t;
                            return t = e, r[47] = t[0], t
                        })
                    }, function(e) {
                        return r[38] = r[47] == null ? "" : r[47]
                    }])
                }, function(e) {
                    return r[39] = ":", t.blobs.neq(r[15], void 0) ? t.sequence([function(e) {
                        return r[45] = t.createArray(), r[51] = (r[45].push(t.i64.cast([0, 18])), r[45]), t.nativeOperation(n("LSCreateDerivedKeys.nop"), t.blob("bWViL2RlYnVnL2ZpbmdlcnByaW50L01FQkVwb2NoUm9vdEtleQ=="), void 0, r[15], r[45]).then(function(e) {
                            var t;
                            return t = e, r[46] = t[0], t
                        })
                    }, function(e) {
                        return r[46] !== void 0 ? t.sequence([function(e) {
                            return r[51] = t.i64.of_int32(r[46].length), t.i64.ge(r[51], t.i64.cast([0, 1])) ? t.sequence([function(e) {
                                return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[46], t.i64.cast([0, 0])).then(function(e) {
                                    var t;
                                    return t = e, r[53] = t[0], r[54] = t[1], t
                                })
                            }, function(e) {
                                return r[52] = r[53]
                            }]) : t.sequence([function(e) {
                                return (function(e) {
                                    t.logger(e).mustfix(e)
                                })("[EncryptedBackups][MEBFingerprint] CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM."), r[54] = "CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM.", (function(e) {
                                    t.logger(e).mustfix(e)
                                })(["[EncryptedBackups][MEBFingerprint] ", "", r[54]].join("")), r[53] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBFingerprint", r[54], r[53], t.i64.cast([0, 3]))
                            }, function(e) {
                                return r[52] = void 0
                            }])
                        }, function(e) {
                            return r[47] = r[52]
                        }]) : t.sequence([function(e) {
                            return (function(e) {
                                t.logger(e).mustfix(e)
                            })("[EncryptedBackups][MEBFingerprint] CreateDerivedKeys returned null. This should never happen; aborting dasm VM."), r[52] = "CreateDerivedKeys returned null. This should never happen; aborting dasm VM.", (function(e) {
                                t.logger(e).mustfix(e)
                            })(["[EncryptedBackups][MEBFingerprint] ", "", r[52]].join("")), r[51] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBFingerprint", r[52], r[51], t.i64.cast([0, 3]))
                        }, function(e) {
                            return r[47] = void 0
                        }])
                    }, function(e) {
                        return t.blobs.neq(r[47], void 0) ? r[48] = !0 : r[48] = !1, r[48] || ((function(e) {
                            t.logger(e).mustfix(e)
                        })("LS::assert is failed. Attempting to coerce a null value to nonnull."), t.throw("LS::assert is failed. Attempting to coerce a null value to nonnull.")), t.nativeOperation(n("LSBase64Encode.nop"), r[47]).then(function(e) {
                            var t;
                            return t = e, r[49] = t[0], t
                        })
                    }, function(e) {
                        return r[49] !== void 0 ? r[50] = r[49] : r[50] = "encodingfailed", r[40] = r[50]
                    }]) : t.resolve(r[40] = "null")
                }, function(e) {
                    return t.nativeOperation(n("LSBase64Encode.nop"), r[14]).then(function(e) {
                        var t;
                        return t = e, r[41] = t[0], t
                    })
                }, function(n) {
                    var o;
                    return r[42] = new t.Map, r[42].set("encryption_version", r[13]), r[42].set("epoch_anon_id", r[41] == null ? "" : r[41]), r[42].set("message_encryption_values", [r[21], r[39], r[26], r[39], r[31], r[39], r[38]].join("")), r[42].set("root_key_fingerprint", r[40]), r[42].set("backup_id", e[0]), r[43] = t.toJSON(r[42]), r[44] = new t.Map, r[44].set("encrypted_message_payload", r[4]), r[44].set("value_secret_ref", r[43]), o = [r[44], void 0], r[5] = o[0], r[6] = o[1]
                }]) : t.resolve((r[13] = new t.Map, r[13].set("error_code", t.i64.cast([0, 40])), r[13].set("stored_procedure", "LSEncryptedBackupsEncryptMessagePayloadV2StoredProcedure"), r[13].set("error_message", ""), a = [void 0, r[13]], r[5] = a[0], r[6] = a[1]))
            }, function(e) {
                return r[7] = t.i64.of_float(Date.now()), r[8] = t.i64.random(), r[10] = "Finishing execution. Execution time: ", r[11] = t.i64.to_string(t.i64.sub(r[7], r[0])), r[12] = " ms", r[9] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][encryptMessagePayloadV2] ", r[9], r[10], r[9], r[11], r[9], r[12]].join("")), t.i64.eq(t.i64.mod_(r[8], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[13] = ",", r[14] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "encryptMessagePayloadV2", [r[10], r[13], r[11], r[13], r[12]].join(""), r[14], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var t;
                return t = [r[5], r[6]], o[0] = t[0], o[1] = t[1], t
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsEncryptMessagePayloadV2StoredProcedure", e.__tables__ = [], a.exports = e
}), null)
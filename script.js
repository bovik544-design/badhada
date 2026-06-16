function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import { c as _c } from "react/compiler-runtime";
import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Lock, ShieldCheck, User, Upload, Ticket } from 'lucide-react';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function RaffleApp() {
  var $ = _c(55);
  var _useState = useState(_temp2),
    _useState2 = _slicedToArray(_useState, 2),
    slots = _useState2[0],
    setSlots = _useState2[1];
  var _useState3 = useState(null),
    _useState4 = _slicedToArray(_useState3, 2),
    selectedNumber = _useState4[0],
    setSelectedNumber = _useState4[1];
  var _useState5 = useState(""),
    _useState6 = _slicedToArray(_useState5, 2),
    username = _useState6[0],
    setUsername = _useState6[1];
  var _useState7 = useState(""),
    _useState8 = _slicedToArray(_useState7, 2),
    phone = _useState8[0],
    setPhone = _useState8[1];
  var _useState9 = useState(""),
    _useState10 = _slicedToArray(_useState9, 2),
    screenshot = _useState10[0],
    setScreenshot = _useState10[1];
  var _useState11 = useState(false),
    _useState12 = _slicedToArray(_useState11, 2),
    isAdmin = _useState12[0],
    setIsAdmin = _useState12[1];
  var _useState13 = useState(""),
    _useState14 = _slicedToArray(_useState13, 2),
    adminPassword = _useState14[0],
    setAdminPassword = _useState14[1];
  var _useState15 = useState(""),
    _useState16 = _slicedToArray(_useState15, 2),
    adminError = _useState16[0],
    setAdminError = _useState16[1];
  var _useState17 = useState(null),
    _useState18 = _slicedToArray(_useState17, 2),
    winner = _useState18[0],
    setWinner = _useState18[1];
  var t0;
  var t1;
  if ($[0] !== slots) {
    t0 = function t0() {
      localStorage.setItem("raffle_slots", JSON.stringify(slots));
    };
    t1 = [slots];
    $[0] = slots;
    $[1] = t0;
    $[2] = t1;
  } else {
    t0 = $[1];
    t1 = $[2];
  }
  useEffect(t0, t1);
  var t2;
  if ($[3] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = function t2(slot) {
      if (slot.status === "available") {
        setSelectedNumber(slot.number);
      }
    };
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  var handleSlotClick = t2;
  var t3;
  if ($[4] === Symbol["for"]("react.memo_cache_sentinel")) {
    t3 = function t3(e) {
      var file = e.target.files[0];
      if (file) {
        var reader = new FileReader();
        reader.onloadend = function () {
          setScreenshot(reader.result);
        };
        reader.readAsDataURL(file);
      }
    };
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  var handleFileChange = t3;
  var t4;
  if ($[5] !== phone || $[6] !== screenshot || $[7] !== selectedNumber || $[8] !== username) {
    t4 = function t4(e_0) {
      e_0.preventDefault();
      if (!username || !phone || !screenshot || !selectedNumber) {
        alert("Please fill all fields and upload a payment receipt screenshot!");
        return;
      }
      setSlots(function (prev) {
        return prev.map(function (slot_0) {
          if (slot_0.number === selectedNumber) {
            return _objectSpread(_objectSpread({}, slot_0), {}, {
              status: "pending",
              user: {
                name: username,
                phone: phone
              },
              screenshot: screenshot
            });
          }
          return slot_0;
        });
      });
      setSelectedNumber(null);
      setUsername("");
      setPhone("");
      setScreenshot("");
      alert("Number ".concat(selectedNumber, " submitted successfully! Waiting for admin approval."));
    };
    $[5] = phone;
    $[6] = screenshot;
    $[7] = selectedNumber;
    $[8] = username;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  var handlePurchaseSubmit = t4;
  var t5;
  if ($[10] !== adminPassword) {
    t5 = function t5(e_1) {
      e_1.preventDefault();
      if (adminPassword === "badho") {
        setIsAdmin(true);
        setAdminError("");
      } else {
        setAdminError("Incorrect Password!");
      }
    };
    $[10] = adminPassword;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  var handleAdminLogin = t5;
  var t6;
  if ($[12] === Symbol["for"]("react.memo_cache_sentinel")) {
    t6 = function t6(number) {
      setSlots(function (prev_0) {
        return prev_0.map(function (slot_1) {
          return slot_1.number === number ? _objectSpread(_objectSpread({}, slot_1), {}, {
            status: "confirmed"
          }) : slot_1;
        });
      });
    };
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  var handleApprove = t6;
  var t7;
  if ($[13] === Symbol["for"]("react.memo_cache_sentinel")) {
    t7 = function t7(number_0) {
      if (window.confirm("Are you sure you want to decline and free up number ".concat(number_0, "?"))) {
        setSlots(function (prev_1) {
          return prev_1.map(function (slot_2) {
            return slot_2.number === number_0 ? {
              number: slot_2.number,
              status: "available",
              user: null,
              screenshot: null
            } : slot_2;
          });
        });
      }
    };
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  var handleDecline = t7;
  var t8;
  if ($[14] !== slots) {
    t8 = function t8() {
      var confirmedSlots = slots.filter(_temp3);
      if (confirmedSlots.length === 0) {
        alert("No confirmed spots to draw from!");
        return;
      }
      var randomIndex = Math.floor(Math.random() * confirmedSlots.length);
      setWinner(confirmedSlots[randomIndex]);
    };
    $[14] = slots;
    $[15] = t8;
  } else {
    t8 = $[15];
  }
  var handleDrawWinner = t8;
  var t9;
  if ($[16] === Symbol["for"]("react.memo_cache_sentinel")) {
    t9 = function t9() {
      if (window.confirm("CRITICAL: Reset entire system? All entries will be deleted.")) {
        var freshSlots = Array.from({
          length: 100
        }, _temp4);
        setSlots(freshSlots);
        setWinner(null);
      }
    };
    $[16] = t9;
  } else {
    t9 = $[16];
  }
  var handleResetSystem = t9;
  var t10;
  if ($[17] !== slots) {
    t10 = slots.filter(_temp5);
    $[17] = slots;
    $[18] = t10;
  } else {
    t10 = $[18];
  }
  var countAvailable = t10.length;
  var t11;
  if ($[19] !== slots) {
    t11 = slots.filter(_temp6);
    $[19] = slots;
    $[20] = t11;
  } else {
    t11 = $[20];
  }
  var countPending = t11.length;
  var t12;
  if ($[21] !== slots) {
    t12 = slots.filter(_temp7);
    $[21] = slots;
    $[22] = t12;
  } else {
    t12 = $[22];
  }
  var countConfirmed = t12.length;
  var t13;
  if ($[23] === Symbol["for"]("react.memo_cache_sentinel")) {
    t13 = /*#__PURE__*/_jsxs("div", {
      children: [/*#__PURE__*/_jsxs("h1", {
        className: "text-3xl font-extrabold flex items-center gap-2",
        children: [/*#__PURE__*/_jsx(Ticket, {
          className: "w-8 h-8"
        }), " 1-100 Premium Raffle"]
      }), /*#__PURE__*/_jsx("p", {
        className: "text-indigo-200 mt-1",
        children: "Pick your numbers, upload receipt, win big!"
      })]
    });
    $[23] = t13;
  } else {
    t13 = $[23];
  }
  var t14;
  if ($[24] !== isAdmin) {
    t14 = function t14() {
      return setIsAdmin(!isAdmin);
    };
    $[24] = isAdmin;
    $[25] = t14;
  } else {
    t14 = $[25];
  }
  var t15;
  if ($[26] !== isAdmin) {
    t15 = isAdmin ? /*#__PURE__*/_jsx(User, {
      className: "w-4 h-4"
    }) : /*#__PURE__*/_jsx(Lock, {
      className: "w-4 h-4"
    });
    $[26] = isAdmin;
    $[27] = t15;
  } else {
    t15 = $[27];
  }
  var t16 = isAdmin ? "Switch to User View" : "Admin Panel";
  var t17;
  if ($[28] !== t14 || $[29] !== t15 || $[30] !== t16) {
    t17 = /*#__PURE__*/_jsxs("header", {
      className: "bg-indigo-600 text-white shadow-md p-6 mb-8 flex justify-between items-center",
      children: [t13, /*#__PURE__*/_jsxs("button", {
        onClick: t14,
        className: "bg-indigo-800 hover:bg-indigo-900 text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2",
        children: [t15, t16]
      })]
    });
    $[28] = t14;
    $[29] = t15;
    $[30] = t16;
    $[31] = t17;
  } else {
    t17 = $[31];
  }
  var t18;
  if ($[32] !== winner) {
    var _winner$user, _winner$user2;
    t18 = winner && /*#__PURE__*/_jsxs("div", {
      className: "bg-yellow-100 border-2 border-yellow-400 text-yellow-900 p-6 rounded-xl mb-8 text-center animate-bounce",
      children: [/*#__PURE__*/_jsx("h2", {
        className: "text-3xl font-black",
        children: "\uD83C\uDF89 WE HAVE A WINNER! \uD83C\uDF89"
      }), /*#__PURE__*/_jsxs("p", {
        className: "text-xl mt-2",
        children: ["Ticket Number: ", /*#__PURE__*/_jsxs("span", {
          className: "font-bold text-2xl text-indigo-700",
          children: ["#", winner.number]
        })]
      }), /*#__PURE__*/_jsxs("p", {
        className: "text-md",
        children: ["Winner Name: ", /*#__PURE__*/_jsx("strong", {
          children: (_winner$user = winner.user) === null || _winner$user === void 0 ? void 0 : _winner$user.name
        }), " | Phone: ", (_winner$user2 = winner.user) === null || _winner$user2 === void 0 ? void 0 : _winner$user2.phone]
      })]
    });
    $[32] = winner;
    $[33] = t18;
  } else {
    t18 = $[33];
  }
  var t19;
  if ($[34] !== adminError || $[35] !== adminPassword || $[36] !== countAvailable || $[37] !== countConfirmed || $[38] !== countPending || $[39] !== handleAdminLogin || $[40] !== handleDrawWinner || $[41] !== handlePurchaseSubmit || $[42] !== isAdmin || $[43] !== phone || $[44] !== screenshot || $[45] !== selectedNumber || $[46] !== slots || $[47] !== username) {
    t19 = !isAdmin ? /*#__PURE__*/_jsxs("div", {
      className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "lg:col-span-2 bg-white p-6 rounded-2xl shadow",
        children: [/*#__PURE__*/_jsx("h2", {
          className: "text-xl font-bold mb-4 flex items-center gap-2",
          children: "Select Your Desired Numbers"
        }), /*#__PURE__*/_jsxs("div", {
          className: "flex gap-4 mb-6 text-sm",
          children: [/*#__PURE__*/_jsxs("span", {
            className: "flex items-center gap-1",
            children: [/*#__PURE__*/_jsx("span", {
              className: "w-4 h-4 bg-gray-200 rounded border block"
            }), " Available (", countAvailable, ")"]
          }), /*#__PURE__*/_jsxs("span", {
            className: "flex items-center gap-1",
            children: [/*#__PURE__*/_jsx("span", {
              className: "w-4 h-4 bg-amber-400 rounded block"
            }), " Pending (", countPending, ")"]
          }), /*#__PURE__*/_jsxs("span", {
            className: "flex items-center gap-1",
            children: [/*#__PURE__*/_jsx("span", {
              className: "w-4 h-4 bg-emerald-500 rounded block"
            }), " Taken (", countConfirmed, ")"]
          })]
        }), /*#__PURE__*/_jsx("div", {
          className: "grid grid-cols-5 sm:grid-cols-10 gap-2",
          children: slots.map(function (slot_3) {
            var bgColor = "bg-gray-200 hover:bg-indigo-200 cursor-pointer text-gray-700";
            if (slot_3.status === "pending") {
              bgColor = "bg-amber-400 text-amber-950 cursor-not-allowed opacity-80";
            }
            if (slot_3.status === "confirmed") {
              bgColor = "bg-emerald-500 text-white cursor-not-allowed";
            }
            if (selectedNumber === slot_3.number) {
              bgColor = "bg-indigo-600 text-white ring-4 ring-indigo-300";
            }
            return /*#__PURE__*/_jsx("button", {
              disabled: slot_3.status !== "available",
              onClick: function onClick() {
                return handleSlotClick(slot_3);
              },
              className: "h-12 font-bold rounded-lg transition-all flex items-center justify-center ".concat(bgColor),
              children: slot_3.number
            }, slot_3.number);
          })
        })]
      }), /*#__PURE__*/_jsx("div", {
        className: "bg-white p-6 rounded-2xl shadow h-fit",
        children: selectedNumber ? /*#__PURE__*/_jsxs("form", {
          onSubmit: handlePurchaseSubmit,
          className: "space-y-4",
          children: [/*#__PURE__*/_jsxs("h3", {
            className: "text-lg font-bold text-indigo-600 border-b pb-2",
            children: ["Booking Ticket: #", selectedNumber]
          }), /*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("label", {
              className: "block text-sm font-medium mb-1",
              children: "Full Name"
            }), /*#__PURE__*/_jsx("input", {
              type: "text",
              required: true,
              value: username,
              onChange: function onChange(e_2) {
                return setUsername(e_2.target.value);
              },
              className: "w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none",
              placeholder: "John Doe"
            })]
          }), /*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("label", {
              className: "block text-sm font-medium mb-1",
              children: "Phone Number"
            }), /*#__PURE__*/_jsx("input", {
              type: "tel",
              required: true,
              value: phone,
              onChange: function onChange(e_3) {
                return setPhone(e_3.target.value);
              },
              className: "w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none",
              placeholder: "+123456789"
            })]
          }), /*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsxs("label", {
              className: "block text-sm font-medium mb-1 flex items-center gap-1",
              children: [/*#__PURE__*/_jsx(Upload, {
                className: "w-4 h-4"
              }), " Payment Screenshot"]
            }), /*#__PURE__*/_jsx("input", {
              type: "file",
              accept: "image/*",
              required: true,
              onChange: handleFileChange,
              className: "w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            })]
          }), screenshot && /*#__PURE__*/_jsxs("div", {
            className: "mt-2 border rounded p-1 bg-gray-50",
            children: [/*#__PURE__*/_jsx("p", {
              className: "text-xs text-gray-400 mb-1",
              children: "Preview:"
            }), /*#__PURE__*/_jsx("img", {
              src: screenshot,
              alt: "Receipt preview",
              className: "max-h-32 mx-auto object-contain rounded"
            })]
          }), /*#__PURE__*/_jsx("button", {
            type: "submit",
            className: "w-full bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-lg font-bold transition",
            children: "Submit Order for Verification"
          })]
        }) : /*#__PURE__*/_jsxs("div", {
          className: "text-center py-12 text-gray-400",
          children: [/*#__PURE__*/_jsx(Ticket, {
            className: "w-12 h-12 mx-auto mb-2 opacity-40"
          }), /*#__PURE__*/_jsx("p", {
            children: "Click any available number on the grid to start purchase verification"
          })]
        })
      })]
    }) : /*#__PURE__*/_jsx("div", {
      className: "bg-white p-6 rounded-2xl shadow",
      children: !isAdmin ? null : adminPassword !== "badho" ? /*#__PURE__*/_jsx("div", {
        className: "max-w-md mx-auto py-12",
        children: /*#__PURE__*/_jsxs("form", {
          onSubmit: handleAdminLogin,
          className: "space-y-4 border p-6 rounded-xl bg-gray-50",
          children: [/*#__PURE__*/_jsxs("h3", {
            className: "text-lg font-bold flex items-center gap-2 text-red-600",
            children: [/*#__PURE__*/_jsx(ShieldCheck, {}), " Admin Gate Verification"]
          }), /*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("label", {
              className: "block text-sm font-medium mb-1",
              children: "Enter Admin Password"
            }), /*#__PURE__*/_jsx("input", {
              type: "password",
              value: adminPassword,
              onChange: function onChange(e_4) {
                return setAdminPassword(e_4.target.value);
              },
              className: "w-full p-2 border rounded-lg"
            })]
          }), adminError && /*#__PURE__*/_jsx("p", {
            className: "text-red-500 text-sm font-semibold",
            children: adminError
          }), /*#__PURE__*/_jsx("button", {
            type: "submit",
            className: "w-full bg-red-600 text-white p-2 rounded-lg font-bold",
            children: "Unlock Admin Area"
          })]
        })
      }) : /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsxs("div", {
          className: "flex flex-col md:flex-row justify-between border-b pb-4 mb-6 gap-4",
          children: [/*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsxs("h2", {
              className: "text-2xl font-black text-red-600 flex items-center gap-2",
              children: [/*#__PURE__*/_jsx(ShieldCheck, {}), " Admin Command Center"]
            }), /*#__PURE__*/_jsx("p", {
              className: "text-sm text-gray-500",
              children: "System Lock Active (Password: badho)"
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "flex gap-2",
            children: [/*#__PURE__*/_jsx("button", {
              onClick: handleDrawWinner,
              className: "bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-6 py-2 rounded-lg transition shadow",
              children: "\uD83C\uDFB0 Draw Random Winner"
            }), /*#__PURE__*/_jsx("button", {
              onClick: handleResetSystem,
              className: "bg-gray-700 hover:bg-red-600 text-white font-bold px-4 py-2 rounded-lg transition",
              children: "Reset System"
            })]
          })]
        }), /*#__PURE__*/_jsxs("div", {
          className: "grid grid-cols-3 gap-4 mb-8 text-center font-bold",
          children: [/*#__PURE__*/_jsxs("div", {
            className: "bg-gray-100 p-3 rounded-lg",
            children: [/*#__PURE__*/_jsx("p", {
              className: "text-sm text-gray-500",
              children: "Available"
            }), /*#__PURE__*/_jsx("p", {
              className: "text-xl",
              children: countAvailable
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "bg-amber-100 text-amber-800 p-3 rounded-lg",
            children: [/*#__PURE__*/_jsx("p", {
              className: "text-sm text-amber-600",
              children: "Awaiting Verification"
            }), /*#__PURE__*/_jsx("p", {
              className: "text-xl",
              children: countPending
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "bg-emerald-100 text-emerald-800 p-3 rounded-lg",
            children: [/*#__PURE__*/_jsx("p", {
              className: "text-sm text-emerald-600",
              children: "Approved Sold Out"
            }), /*#__PURE__*/_jsx("p", {
              className: "text-xl",
              children: countConfirmed
            })]
          })]
        }), /*#__PURE__*/_jsxs("h3", {
          className: "text-lg font-bold mb-4 text-gray-700 border-l-4 border-amber-500 pl-2",
          children: ["Incoming Approvals Queue (", countPending, ")"]
        }), countPending === 0 ? /*#__PURE__*/_jsx("p", {
          className: "text-gray-400 text-center py-8 bg-gray-50 rounded-xl border border-dashed",
          children: "No open ticket requests to verify at this second."
        }) : /*#__PURE__*/_jsx("div", {
          className: "grid grid-cols-1 md:grid-cols-2 gap-6",
          children: slots.filter(_temp8).map(function (slot_4) {
            var _slot_4$user, _slot_4$user2;
            return /*#__PURE__*/_jsxs("div", {
              className: "border border-amber-200 bg-amber-50/40 rounded-xl p-4 flex flex-col justify-between",
              children: [/*#__PURE__*/_jsxs("div", {
                children: [/*#__PURE__*/_jsxs("div", {
                  className: "flex justify-between items-center mb-2",
                  children: [/*#__PURE__*/_jsxs("span", {
                    className: "bg-indigo-600 text-white px-3 py-1 rounded-full font-black text-sm",
                    children: ["Ticket #", slot_4.number]
                  }), /*#__PURE__*/_jsx("span", {
                    className: "text-xs bg-amber-200 text-amber-800 font-bold px-2 py-0.5 rounded",
                    children: "Pending Verification"
                  })]
                }), /*#__PURE__*/_jsxs("div", {
                  className: "space-y-1 text-sm mb-4",
                  children: [/*#__PURE__*/_jsxs("p", {
                    children: [/*#__PURE__*/_jsx("strong", {
                      children: "User:"
                    }), " ", (_slot_4$user = slot_4.user) === null || _slot_4$user === void 0 ? void 0 : _slot_4$user.name]
                  }), /*#__PURE__*/_jsxs("p", {
                    children: [/*#__PURE__*/_jsx("strong", {
                      children: "Phone:"
                    }), " ", (_slot_4$user2 = slot_4.user) === null || _slot_4$user2 === void 0 ? void 0 : _slot_4$user2.phone]
                  })]
                }), /*#__PURE__*/_jsxs("div", {
                  className: "mb-4",
                  children: [/*#__PURE__*/_jsx("p", {
                    className: "text-xs font-semibold text-gray-400 mb-1",
                    children: "Receipt Screenshot:"
                  }), /*#__PURE__*/_jsx("img", {
                    src: slot_4.screenshot,
                    alt: "Receipt",
                    className: "max-h-48 w-full object-contain bg-white rounded border shadow-inner cursor-zoom-in",
                    onClick: function onClick() {
                      return window.open(slot_4.screenshot);
                    }
                  })]
                })]
              }), /*#__PURE__*/_jsxs("div", {
                className: "flex gap-2 border-t pt-3",
                children: [/*#__PURE__*/_jsxs("button", {
                  onClick: function onClick() {
                    return handleApprove(slot_4.number);
                  },
                  className: "flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-bold flex items-center justify-center gap-1 transition",
                  children: [/*#__PURE__*/_jsx(CheckCircle, {
                    className: "w-4 h-4"
                  }), " Accept"]
                }), /*#__PURE__*/_jsxs("button", {
                  onClick: function onClick() {
                    return handleDecline(slot_4.number);
                  },
                  className: "flex-1 bg-red-100 hover:bg-red-200 text-red-700 py-2 rounded-lg font-bold flex items-center justify-center gap-1 transition",
                  children: [/*#__PURE__*/_jsx(XCircle, {
                    className: "w-4 h-4"
                  }), " Decline"]
                })]
              })]
            }, slot_4.number);
          })
        })]
      })
    });
    $[34] = adminError;
    $[35] = adminPassword;
    $[36] = countAvailable;
    $[37] = countConfirmed;
    $[38] = countPending;
    $[39] = handleAdminLogin;
    $[40] = handleDrawWinner;
    $[41] = handlePurchaseSubmit;
    $[42] = isAdmin;
    $[43] = phone;
    $[44] = screenshot;
    $[45] = selectedNumber;
    $[46] = slots;
    $[47] = username;
    $[48] = t19;
  } else {
    t19 = $[48];
  }
  var t20;
  if ($[49] !== t18 || $[50] !== t19) {
    t20 = /*#__PURE__*/_jsxs("main", {
      className: "max-w-6xl mx-auto px-4",
      children: [t18, t19]
    });
    $[49] = t18;
    $[50] = t19;
    $[51] = t20;
  } else {
    t20 = $[51];
  }
  var t21;
  if ($[52] !== t17 || $[53] !== t20) {
    t21 = /*#__PURE__*/_jsxs("div", {
      className: "min-h-screen bg-gray-100 text-gray-800 font-sans pb-12",
      children: [t17, t20]
    });
    $[52] = t17;
    $[53] = t20;
    $[54] = t21;
  } else {
    t21 = $[54];
  }
  return t21;
}
function _temp8(s_3) {
  return s_3.status === "pending";
}
function _temp7(s_2) {
  return s_2.status === "confirmed";
}
function _temp6(s_1) {
  return s_1.status === "pending";
}
function _temp5(s_0) {
  return s_0.status === "available";
}
function _temp4(__0, i_0) {
  return {
    number: i_0 + 1,
    status: "available",
    user: null,
    screenshot: null
  };
}
function _temp3(s) {
  return s.status === "confirmed";
}
function _temp2() {
  var saved = localStorage.getItem("raffle_slots");
  if (saved) {
    return JSON.parse(saved);
  }
  return Array.from({
    length: 100
  }, _temp);
}
function _temp(_, i) {
  return {
    number: i + 1,
    status: "available",
    user: null,
    screenshot: null
  };
}
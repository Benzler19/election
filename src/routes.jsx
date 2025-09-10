// routes.jsx
import React from "react"
const routes = [
  // { path: "/result-score", key: "นับคะแนน", name: "นับคะแนน", component: React.lazy(() => import("./views/result-score"))},
  { path: "/candidate-province", key: "หน้าหลัก", name: "หน้าหลัก", component: React.lazy(() => import("./views/candidate-province")) },
  // { path: "/score", key: "หน้าหลัก", name: "หน้าหลัก", component: React.lazy(() => import("./views/score")) },
  { path: "/candidate", key: "หน้าหลัก", name: "หน้าหลัก", component: React.lazy(() => import("./views/candidate")) },
  { path: "/register", key: "ข้อมูลผู้สมัคร", name: "ข้อมูลผู้สมัคร" , component: React.lazy(() => import("./views/register")) },
  { path: "/president-candidate", key: "ผู้สมัครนายก", name: "ผู้สมัครนายก" , component: React.lazy(() => import("./views/president-candidate")) },
  { path: "/council-candidate", key: "ผู้สมัครสมาชิกสภา", name: "ผู้สมัครสมาชิกสภา" , component: React.lazy(() => import("./views/council-candidate")) },
  { path: "/candidate-number", key: "หมายเลขผู้สมัคร", name: "หมายเลขผู้สมัคร" , component: React.lazy(() => import("./views/candidate-number")) },
  // { path: "/total-score", key: "ผลการนับคะแนน", name: "ผลการนับคะแนน" , component: React.lazy(() => import("./views/total-score")) },
  { path: "/countdown-clock", key: "นาฬิกานับถอยหลัง", name: "นาฬิกานับถอยหลัง" , component: React.lazy(() => import("./views/countdown-clock")) },
  { path: "/", key: "หน้าหลัก", name: "หน้าหลัก", exact: true, component: React.lazy(() => import("./views/home")) },
 
]
export default routes

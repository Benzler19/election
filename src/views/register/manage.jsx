import React, { useState, useEffect } from "react"
import { Card, DataTable, InputText, Column, Button } from "primereact"
import { CandidateModel } from "../../models"
import { useHistory } from "react-router-dom"
import Swal from "sweetalert2"
const candidate_model = new CandidateModel()
const Manage = () => {
  const [state, setState] = useState({
    loading: "",
    candidate: [],
    params: {
      pagination: { current: 1, pageSize: 10 },
      filters: {},
      sorters: {},
    },
    globalFilter: "",
    total: 0,
    history: useHistory(),
  })
  useEffect(() => {
    const fetchData = async (params = state.params) => {
      const candidate = await candidate_model.getCandidateBy({ params })
      setState({ ...state, candidate: candidate.data, total: candidate.total })
    }
    fetchData()
    return () => {}
  }, [state.params, state.candidate_id])
  const header = () => (
    <div className="p-1 flex justify-between items-center px-3 ">
      <label className="text-md font-light">ข้อมูล</label>
      <div>
        <InputText
          value={state.globalFilter}
          className="h-8 w-52"
          placeholder="ค้นหา..."
          onInput={(e) => setState({ ...state, globalFilter: e.target.value })}
          onKeyPress={(e) => {
            e.code == "Enter" ? filter() : ""
          }}
        />
        <i className="absolute pi pi-search -translate-x-8 translate-y-2 text-slate-500 opacity-50"></i>
      </div>
    </div>
  )
  const filter = () => {
    let filters = {
      first_name: state.globalFilter,
      lastname: state.globalFilter,
    }
    const newPagination = {
      ...state.params.pagination,
      current: 1,
    }
    setState({ ...state, params: { ...state.params, filters, pagination: newPagination } })
  }
  const footer = () => (
    <div className="p-1 flex justify-end items-center px-3 ">
      <div className="*:mr-4">
        <label className="text-sm">{`${state.params.pagination.current} of  ${Math.ceil(state.total / state.params.pagination.pageSize)} `}</label>
        <Button
          text
          icon="pi pi-angle-left"
          className="w-4 h-4"
          disabled={state.params.pagination.current <= 1}
          onClick={() => {
            const newPagination = {
              ...state.params.pagination,
              current: state.params.pagination.current - 1,
            }
            setState({ ...state, params: { ...state.params, pagination: newPagination } })
          }}
        />
        <Button
          text
          icon="pi pi-angle-right"
          className="w-4 h-4"
          disabled={Math.ceil(state.total / state.params.pagination.pageSize) <= state.params.pagination.current}
          onClick={() => {
            const newPagination = {
              ...state.params.pagination,
              current: state.params.pagination.current + 1,
            }
            setState({ ...state, params: { ...state.params, pagination: newPagination } })
          }}
        />
      </div>
    </div>
  )

  const _onDelete = (code) => {
    Swal.fire({
      title: `ลบข้อมูล !!`,
      text: `ยืนยันการลบข้อมูล !!`,
      icon: "warning",
      showCancelButton: true,
    }).then(async ({ value }) => {
      if (value) {
        const res = await candidate_model.deleteCandidateById({ candidate_id: code })
        if (res.require) {
          Swal.fire({
            title: `ยืนยันการลบข้อมูล `,
            text: "",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then((v) => {
            setState({ ...state, candidate_id: "หีหมา" })
          })
        } else {
          Swal.fire({
            title: `ข้อมูลผิดพลาด`,
            text: `โปรดแจ้งผู้ดูแลระบบ กรุณารอสักครู่และลองใหม่อีกครั้ง`,
            icon: "error",
          })
        }
      }
    })
  }
  return (
    <div>
      <Card className="min-h-[75vh] bg-slate-200/25">
        <div className="flex justify-end gap-4 py-2">
          {" "}
          <Button className="h-8" label="เพิ่มผู้สมัคร" onClick={() => state.history.push(`/register/insert`)} />
        </div>
        <DataTable
          className="border-[1px] border-t-0 "
          size="small"
          header={header}
          footer={footer}
          value={state.candidate}
          responsiveLayout="stack"
          pt={{ header: { className: "p-0 bg-white" } }}
        >
          <Column header="ลำดับ" headerStyle={{ background: "#E2E8F0", color: "black" }} body={(row, idx) => idx.rowIndex + 1} />
          <Column
            header="ชื่อ-นามสกุล"
            headerStyle={{ background: "#E2E8F0", color: "black" }}
            body={(row, idx) => `${row.first_name} ${row.lastname}`}
          />
          <Column
            header="ลำดับการจับหมายเลขผู้สมัคร"
            headerStyle={{ background: "#E2E8F0", color: "black" }}
            field ='runno_id'
          />
          <Column
            header="หมายเลขผู้สมัคร"
            headerStyle={{ background: "#E2E8F0", color: "black" }}
            field ='candidate_number'
          />
          <Column
            header="จัดการ"
            headerStyle={{ background: "#E2E8F0", color: "black" }}
            body={(row) => (
              <div className="flex gap-2">
                <Button
                  className="text-yellow-400 w-6 h-6"
                  severity="warning"
                  icon="pi pi-pencil"
                  rounded
                  text
                  onClick={() => state.history.push(`/register/update/${row.candidate_id}`)}
                />
                <Button
                  className="w-6 h-6"
                  severity="danger"
                  icon="pi pi-trash"
                  rounded
                  text
                  onClick={() => {
                    _onDelete(row.candidate_id)
                  }}
                />
              </div>
            )}
          />
        </DataTable>
      </Card>
    </div>
  )
}

export default Manage

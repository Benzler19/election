import React, { useState, useEffect } from "react"
import { Button, InputText, Dropdown } from "primereact"
import { SubCandidateModel, UploadModel } from "../../models"
import { Enum } from "../../component"
import { useHistory } from "react-router-dom"
import Swal from "sweetalert2"
const sub_candidate_model = new SubCandidateModel()
const upload_model = new UploadModel()

const Insert = () => {
  const [state, setState] = useState({
    firstName: "",
    lastName: "",
    params: {
      pagination: { current: 1, pageSize: 8 },
      filters: {},
      sorters: {},
    },
    formData: new FormData(),
    file_name: "",
    area: "",
    sub_candidate_number: "ไม่ระบุ",
    runno_id: "ไม่ระบุ",
  })
  const history = useHistory()

  useEffect(() => {
    const fetchData = () => {}
    fetchData()
  }, [])

  const handleInput = (e, name) => {
    let updateState = state
    updateState[name] = e
    setState(updateState)
  }

  const handleSubmit = async () => {
    const dataInsert = {
      first_name: state.firstName,
      lastname: state.lastName,
      runno_id: state.runno_id,
      sub_candidate_number: state.sub_candidate_number,
      file_name: state.file_name,
      area: state.area,
    }
    const resAtt = await upload_model.insertUpload(state.formData)
    const res = await sub_candidate_model.insertSubCandidate(dataInsert)
    if (res.require && resAtt.ok) {
      Swal.fire({
        title: "บันทึกข้อมูลเรียบร้อย",
        text: "",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      }).then((v) => history.push("/council-candidate/manage"))
    } else {
      Swal.fire({
        title: "เกิดข้อผิดพลาด !!!",
        text: "ไม่สามารถทำรายการได้กรุณาติดต่อแอดมิน !!!",
        icon: "error",
      })
    }
  }

  const handleUpload = (e) => {
    const formData = new FormData()
    const newName = Math.floor(Math.random() * 50000) + ".jpg"
    formData.append("file", e[0], encodeURIComponent(newName))
    setState({ ...state, formData, file_name: newName })
  }
  return (
    <div className="flex justify-center mt-8">
      <div className="min-w-[80%] bg-slate-200 rounded-xl shadow-lg px-5 py-5">
        <div className="grid grid-cols-2">
          <div className="flex flex-col gap-4">
            <div className="h-[8rem] w-[8rem] rounded-full bg-black"></div>
            <input type="file" accept="image/png, image/gif, image/jpeg" onChange={(e) => handleUpload(e.target.files)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label>ชื่อจริง</label>
              <InputText className="h-8" placeholder="ex. วิทวัท" onChange={(e) => handleInput(e.target.value, "firstName")} />
            </div>
            <div className="flex flex-col">
              <label>นามสกุล</label>
              <InputText className="h-8" placeholder="ex. เวียงพิง" onChange={(e) => handleInput(e.target.value, "lastName")} />
            </div>
            <div className="flex flex-col">
              <label>เบอร์ปลัด</label>
              <InputText className="h-8" placeholder="ex. 1 " onChange={(e) => handleInput(e.target.value, "runno")} />
            </div>
            <div className="flex flex-col">
              <label>เบอร์จริง</label>
              <InputText className="h-8" placeholder="ex. 1" onChange={(e) => handleInput(e.target.value, "number")} />
            </div>
            <div className="flex flex-col">
              <label>เขต</label>
              <Dropdown
                style={{ height: "2.5rem" }}
                className={"p-inputtext-sm col-12 p-0"}
                value={state.area}
                options={Enum.area}
                onChange={(e) => {setState({ ...state, area: e.target.value })}}
                optionLabel="name"
                optionValue="id"
                //showClear
                placeholder="เลือกเขต"
                filter
                editable
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end mt-5 gap-4">
          <Button label="บันทึก" className="h-8" onClick={() => handleSubmit()} />
          <Button label="ยกเลิก" severity="info" onClick={() => history.push("/council-candidate/manage")} outlined className="h-8" />
        </div>
      </div>
    </div>
  )
}

export default Insert

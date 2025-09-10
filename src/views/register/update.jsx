import React, { useState, useEffect } from "react"
import { CandidateModel, UploadModel } from "../../models"
import { Button, InputText } from "primereact"
import { useHistory } from "react-router-dom"
import Swal from "sweetalert2"
const candidate_model = new CandidateModel()
const upload_model = new UploadModel()
const Update = (props) => {
  const [state, setState] = useState({
    first_name: "",
    lastname: "",
    runno_id: "",
    candidate_number: "",
    candidate_id: "",
    file_name: "",
    formData: new FormData(),
  })
  const history = useHistory()
  useEffect(() => {
    const fetchData = async () => {
      const { code } = props.match.params
      const candidate = await candidate_model.getCandidateById({ candidate_id: code })
      const { candidate_id, first_name, lastname, runno_id, candidate_number, file_name } = candidate.data[0]
      setState({
        ...state,
        first_name,
        lastname,
        runno_id,
        candidate_number,
        file_name,
        candidate_id,
      })
    }
    fetchData()
    return () => {}
  }, [])
  const handleSubmit = async () => {
    const dataInsert = {
      candidate_id: state.candidate_id,
      first_name: state.first_name,
      lastname: state.lastname,
      runno_id: state.runno_id ==''? 'ไม่ระบุ':state.runno_id,
      candidate_number: state.candidate_number ==''? 'ไม่ระบุ':state.candidate_number,
      file_name: state.file_name,
    }
    const resAtt = await upload_model.insertUpload(state.formData)
    const res = await candidate_model.updateCandidateById(dataInsert)
    if (res.require && resAtt.ok) {
      Swal.fire({
        title: "บันทึกข้อมูลเรียบร้อย",
        text: "",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      }).then((v) => history.push("/register/manage"))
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
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className="flex flex-col gap-4">
            <img
              className="h-[8rem] w-[8rem] rounded-full bg-black "
              src={state.file_name ? import.meta.env.VITE_BASE_URL + state.file_name : `/img/profile.png`}
            ></img>
            <input type="file" accept="image/png, image/gif, image/jpeg" onChange={(e) => handleUpload(e.target.files)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label>ชื่อจริง</label>
              <InputText
                className="h-8"
                value={state.first_name || ""}
                placeholder="ex. วิทวัท"
                onChange={(e) => setState({ ...state, first_name: e.target.value })}
              />
            </div>
            <div className="flex flex-col">
              <label>นามสกุล</label>
              <InputText
                className="h-8"
                value={state.lastname || ""}
                placeholder="ex. เวียงพิง"
                onChange={(e) => setState({ ...state, lastname: e.target.value })}
              />
            </div>
            <div className="flex flex-col">
              <label>เบอร์ปลัด</label>
              <InputText
                className="h-8"
                value={state.runno_id || ""}
                placeholder="ex. 1 "
                onChange={(e) => setState({ ...state, runno_id: e.target.value.replace("ไม่ระบุ", "") })}
              />
            </div>
            <div className="flex flex-col">
              <label>เบอร์จริง</label>
              <InputText
                value={state.candidate_number || ""}
                className="h-8"
                placeholder="ex. 1"
                onChange={(e) => setState({ ...state, candidate_number: e.target.value.replace("ไม่ระบุ", "") })}
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end mt-5 gap-4">
          <Button label="บันทึก" className="h-8" onClick={() => handleSubmit()} />
          <Button label="ยกเลิก" severity="info" onClick={() => history.push("/register/manage")} outlined className="h-8" />
        </div>
      </div>
    </div>
  )
}

export default Update

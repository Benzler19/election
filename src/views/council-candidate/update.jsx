import React, { useState, useEffect } from "react"
import { SubCandidateModel, UploadModel } from "../../models"
import { Button, InputText,Dropdown } from "primereact"
import { useHistory } from "react-router-dom"
import { Enum } from "../../component"
import Swal from "sweetalert2"
const sub_candidate_model = new SubCandidateModel()
const upload_model = new UploadModel()
const Update = (props) => {
  const [state, setState] = useState({
    first_name: "",
    lastname: "",
    runno_id: "",
    sub_candidate_number: "",
    sub_candidate_table_uuid: "",
    file_name: "",
    formData: new FormData(),
    area:''
  })
  const history = useHistory()
  useEffect(() => {
    const fetchData = async () => {
      const { code } = props.match.params
      const sub_candidate = await sub_candidate_model.getSubCandidateById({ sub_candidate_table_uuid: code })
      
      const { sub_candidate_table_uuid, first_name, lastname, runno_id, sub_candidate_number, file_name ,area} = sub_candidate.data[0]
      setState({
        ...state,
        first_name,
        lastname,
        runno_id,
        sub_candidate_number,
        file_name,
        sub_candidate_table_uuid,
        area
      })
    }
    fetchData()
    return () => {}
  }, [])
  const handleSubmit = async () => {
    const dataInsert = {
      sub_candidate_table_uuid: state.sub_candidate_table_uuid,
      first_name: state.first_name,
      lastname: state.lastname,
      runno_id: state.runno_id ==''? 'ไม่ระบุ':state.runno_id,
      sub_candidate_number: state.sub_candidate_number ==''? 'ไม่ระบุ':state.sub_candidate_number,
      file_name: state.file_name,
      area:state.area
    }
    const resAtt = await upload_model.insertUpload(state.formData)
    const res = await sub_candidate_model.updateSubCandidateById(dataInsert)
    if (res.require && resAtt.ok) {
      Swal.fire({
        title: "แก้ไขข้อมูลเรียบร้อย",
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
                value={state.sub_candidate_number || ""}
                className="h-8"
                placeholder="ex. 1"
                onChange={(e) => setState({ ...state, sub_candidate_number: e.target.value.replace("ไม่ระบุ", "") })}
              />
            </div>
            <div className="flex flex-col">
              <label>เขต</label>
              <Dropdown
                style={{ height: "2.5rem" }}
                className={"p-inputtext-sm col-12 p-0"}
                value={state.area}
                options={Enum.area}
                onChange={(e) => {setState({...state, area: e.target.value })}}
                optionLabel="name"
                optionValue="id"
                //showClear
                placeholder="เลือกเขต"
                filter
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

export default Update

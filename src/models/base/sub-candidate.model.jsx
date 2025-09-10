import { BaseFetch } from "../main-model"
export default class SubCandidateModel extends BaseFetch {
  getSubCandidateBy = (data) =>
    this.authFetch({
      url: "sub-candidate/getSubCandidateBy",
      method: "POST",
      body: JSON.stringify(data),
    })
  getSubCandidateById = (data) =>
    this.authFetch({
      url: "sub-candidate/getSubCandidateById",
      method: "POST",
      body: JSON.stringify(data),
    })
    getAreaSubCandidateBy = (data) =>
      this.authFetch({
        url: "sub-candidate/getAreaSubCandidateBy",
        method: "POST",
        body: JSON.stringify(data),
      })
      getAreaSubCandidateDataBy = (data) =>
        this.authFetch({
          url: "sub-candidate/getAreaSubCandidateDataBy",
          method: "POST",
          body: JSON.stringify(data),
        })
    updateSubCandidateById = (data) =>
    this.authFetch({
      url: "sub-candidate/updateSubCandidateById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertSubCandidate = (data) =>
    this.authFetch({
      url: "sub-candidate/insertSubCandidate",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteSubCandidateById = (data) =>
    this.authFetch({
      url: "sub-candidate/deleteSubCandidateById",
      method: "POST",
      body: JSON.stringify(data),
    })
}

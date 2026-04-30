// import axios from 'axios'

// const BASE = 'http://localhost:8000'

// export const loginUser = (username, password, role) =>
//   axios.post(`${BASE}/auth/login`, { username, password, role })

// export const submitBug = (bugData) =>
//   axios.post(`${BASE}/bugs/submit`, bugData)

// export const getAllBugs = () =>
//   axios.get(`${BASE}/bugs/all`)

// export const getBugById = (id) =>
//   axios.get(`${BASE}/bugs/${id}`)

// export const deleteBug = (id) =>
//   axios.delete(`${BASE}/bugs/${id}`)

// export const getStats = () =>
//   axios.get(`${BASE}/bugs/stats/summary`)

import axios from 'axios'

const BASE = 'http://localhost:8000'

export const loginUser = (username, password, role) =>
  axios.post(`${BASE}/auth/login`, { username, password, role })

export const submitBug = (bugData) =>
  axios.post(`${BASE}/bugs/submit`, bugData)

export const getAllBugs = () =>
  axios.get(`${BASE}/bugs/all`)

export const getBugById = (id) =>
  axios.get(`${BASE}/bugs/${id}`)

export const deleteBug = (id) =>
  axios.delete(`${BASE}/bugs/${id}`)

export const getStats = () =>
  axios.get(`${BASE}/bugs/stats/summary`)

export const pmReview = (data) =>
  axios.post(`${BASE}/bugs/pm-review`, data)

export const devUpdate = (data) =>
  axios.post(`${BASE}/bugs/dev-update`, data)

export const retestBug = (data) =>
  axios.post(`${BASE}/bugs/retest`, data)

export const getDevBugs = (developer) =>
  axios.get(`${BASE}/bugs/my-bugs/${developer}`)

export const getRetestQueue = () =>
  axios.get(`${BASE}/bugs/retest-queue`)

export const getDevelopers = () =>
  axios.get(`${BASE}/auth/developers`)
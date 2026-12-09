import axios from "axios"
const API=axios.create({
    baseURL: "https://nearpro-backend.vercel.app"
})
export default API
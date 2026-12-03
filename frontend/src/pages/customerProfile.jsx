import { useEffect, useState } from "react";
import API from "../components/api";

function Profile() {
    const [userdata,setUserdata]=useState({});
    useEffect(()=>{
        const getdata=async()=>{
            try{
                const token=localStorage.getItem("token")
                const response=await API.get("/api/users/getUserById",{
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                })
                if(response.data.success===true){
                    setUserdata(response.data.data)
                }
            }catch(error){
                console.log(error.message)
            }
        }
        getdata()
    },[])

    return (
        <div className="min-h-screen bg-slate-50 flex justify-center items-center px-4">
            <div className="bg-white border border-slate-200 w-full max-w-md p-8 shadow-sm">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-blue-900">My Profile</h1>
                    <p className="text-sm text-slate-500 mt-2">Manage your personal information</p>
                </div>

                <div className="space-y-6">
                    <div className="border-b border-slate-100 pb-4">
                        <label className="text-sm font-medium text-slate-500">Name</label>
                        <p className="text-base font-semibold text-slate-800 mt-1">{userdata.name}</p>
                    </div>

                    <div className="border-b border-slate-100 pb-4">
                        <label className="text-sm font-medium text-slate-500">Email</label>
                        <p className="text-base font-semibold text-slate-800 mt-1">{userdata.email}</p>
                    </div>

                    <div className="border-b border-slate-100 pb-4">
                        <label className="text-sm font-medium text-slate-500">Age</label>
                        <p className="text-base font-semibold text-slate-800 mt-1">{userdata.age}</p>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-500">User ID</label>
                        <p className="text-sm text-slate-600 mt-1 break-all">{userdata._id}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile;
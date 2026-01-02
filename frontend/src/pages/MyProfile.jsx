// import React, { useState } from 'react'
// import { assets } from '../assets/assets_frontend/assets'

// const MyProfile = () => {

//   const [userData, setUserData] = useState({
//     name: "Edward Vincet",
//     image: assets.profile_pic,
//     email: 'abc@gmail.com',
//     phone: '+91 9999998888',
//     address: {
//       line1: "57th Cross,RichMond",
//       line2: "Circle,Church Road, London"
//     },
//     gender: 'Male',
//     dob: '2000-01-20'
//   });

//   const [isEdit, setIsEdit] = useState(false);




//   return (
//     <div className='max-w-lg flex flex-col gap-2 text-sm'>
//       <img className='w-36 rounded' src={userData.image} alt="" />

//       {
//         isEdit
//           ? <input className='bg-gray-50 text-3xl font-medium max-w-60 mt-4' type='text' value={userData.name} onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))} />
//           : <p>{userData.name}</p>
//       }

//       <hr  className='bg-zinc-400 h-[1px] border-none'/>
//       <div>
//         <p className='text-neutral-500 underline mt-3'>CONTACT INFORMATION</p>
//         <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
//           <p className='font-medium'>Email id :</p>
//           <p className='text-blue-500'>{userData.email}</p>
//           <p className='font-medium'>Phone : </p>
//           {
//             isEdit
//               ? <input className='bg-gray-100 max-w-52' type='text' value={userData.phone} onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))} />
//               : <p className='text-blue-400'>{userData.phone}</p>
//           }
//           <p className='font-medium'>Address : </p>
//           {
//             isEdit
//             ? <p>
//               <input className='bg-gray-50' value={userData.address.line1} onChange={(e)=>setUserData(prev => ({...prev,address:{...prev.address,line1:e.target.value}}))} type="text" />
//               <br />
//               <input className='bg-gray-50' value={userData.address.line2} onChange={(e)=>setUserData(prev =>({...prev,address:{...prev.address,line2:e.target.value}}))} type="text" />
//             </p>
//             : <p className='text-gray-500'>
//               {userData.address.line1}
//               <br />
//               {userData.address.line2}
//             </p>
//           }
//         </div>
//       </div>

//       <div>
//         <p className='text-neutral-500 underline mt-3'>BASIC INFORMATION</p>
//         <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
//           <p className='font-medium'>Gender : </p>
//           {
//             isEdit
//             ? <select className='max-w-20 bg-gray-100' value={userData.gender} onChange={(e)=>setUserData(prev => ({...prev,gender:e.target.value}))}>
//               <option value="Male">Male</option>
//               <option value="Female">Female</option>
//             </select>
//             : <p className='text-gray-400'>{userData.gender}</p>
//           }
//           <p className='font-medium'>BirthDay : </p>
//           {
//             isEdit
//             ? <input className='max-w-28 bg-gray-100' value={userData.dob} onChange={(e)=>setUserData(prev =>({...prev,dob:e.target.value}))} type='date'/>
//             :<p className='text-gray-400'>{userData.dob}</p>
//           }
//         </div>
//       </div>

//       <div className='mt-10'>
//         {
//           isEdit
//           ? <button className='border border-[#5f6FFF] px-8 py-2 rounded-full hover:bg-[#5f6FFF] hover:text-white transition-all' onClick={()=>setIsEdit(false)}>Save Information</button>
//           : <button className='border border-[#5f6FFF] px-8 py-2 rounded-full hover:bg-[#5f6FFF] hover:text-white transition-all' onClick={()=>setIsEdit(true)}>Edit</button>
//         }
//       </div>

//     </div>
//   )
// }

// export default MyProfile

import React, { useState } from 'react'
import { assets } from '../assets/assets_frontend/assets'

const MyProfile = () => {
  const [userData, setUserData] = useState({
    name: "Edward Vincet",
    image: assets.profile_pic,
    email: 'abc@gmail.com',
    phone: '+91 9999998888',
    address: {
      line1: "57th Cross,RichMond",
      line2: "Circle,Church Road, London"
    },
    gender: 'Male',
    dob: '2000-01-20'
  });

  const [isEdit, setIsEdit] = useState(false);

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-8 flex flex-col gap-6 text-sm border border-gray-100">
      {/* Profile Image */}
      <div className="flex items-center gap-6">
        <img
          className="w-32 h-32 rounded-xl object-cover shadow-md border"
          src={userData.image}
          alt="profile"
        />
        <div>
          {isEdit ? (
            <input
              className="bg-gray-50 text-2xl font-semibold max-w-xs mt-2 p-2 rounded-lg border focus:ring-2 focus:ring-[#5f6FFF] outline-none"
              type="text"
              value={userData.name}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, name: e.target.value }))
              }
            />
          ) : (
            <p className="text-3xl font-semibold text-gray-800">{userData.name}</p>
          )}
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Contact Info */}
      <div>
        <p className="text-neutral-500 font-semibold tracking-wide mb-4">
          CONTACT INFORMATION
        </p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-3 text-neutral-700">
          <p className="font-medium">Email:</p>
          <p className="text-blue-600">{userData.email}</p>

          <p className="font-medium">Phone:</p>
          {isEdit ? (
            <input
              className="bg-gray-50 p-2 rounded-lg border focus:ring-2 focus:ring-[#5f6FFF] outline-none"
              type="text"
              value={userData.phone}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
          ) : (
            <p className="text-blue-500">{userData.phone}</p>
          )}

          <p className="font-medium">Address:</p>
          {isEdit ? (
            <div className="flex flex-col gap-2">
              <input
                className="bg-gray-50 p-2 rounded-lg border focus:ring-2 focus:ring-[#5f6FFF] outline-none"
                value={userData.address.line1}
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    address: { ...prev.address, line1: e.target.value },
                  }))
                }
                type="text"
              />
              <input
                className="bg-gray-50 p-2 rounded-lg border focus:ring-2 focus:ring-[#5f6FFF] outline-none"
                value={userData.address.line2}
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    address: { ...prev.address, line2: e.target.value },
                  }))
                }
                type="text"
              />
            </div>
          ) : (
            <p className="text-gray-500">
              {userData.address.line1}
              <br />
              {userData.address.line2}
            </p>
          )}
        </div>
      </div>

      {/* Basic Info */}
      <div>
        <p className="text-neutral-500 font-semibold tracking-wide mb-4">
          BASIC INFORMATION
        </p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-3 text-neutral-700">
          <p className="font-medium">Gender:</p>
          {isEdit ? (
            <select
              className="bg-gray-50 p-2 rounded-lg border focus:ring-2 focus:ring-[#5f6FFF] outline-none"
              value={userData.gender}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, gender: e.target.value }))
              }
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          ) : (
            <p className="text-gray-600">{userData.gender}</p>
          )}

          <p className="font-medium">Birthday:</p>
          {isEdit ? (
            <input
              className="bg-gray-50 p-2 rounded-lg border focus:ring-2 focus:ring-[#5f6FFF] outline-none"
              value={userData.dob}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, dob: e.target.value }))
              }
              type="date"
            />
          ) : (
            <p className="text-gray-600">{userData.dob}</p>
          )}
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-8 flex justify-center">
        {isEdit ? (
          <button
            className="border border-[#5f6FFF] px-8 py-2 rounded-full bg-[#5f6FFF] text-white shadow-md hover:shadow-lg hover:scale-105 transition-all"
            onClick={() => setIsEdit(false)}
          >
            Save Information
          </button>
        ) : (
          <button
            className="border border-[#5f6FFF] px-8 py-2 rounded-full text-[#5f6FFF] hover:bg-[#5f6FFF] hover:text-white shadow-md hover:shadow-lg hover:scale-105 transition-all"
            onClick={() => setIsEdit(true)}
          >
            Edit
          </button>
        )}
      </div>
    </div>
  )
}

export default MyProfile


import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const Footer = () => {
  return (
    <div className="md:mx-10">
      {/* top section */}
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        
        {/* left section */}
        <div>
          <img className="mb-5 w-40" src={assets.logo} alt="Prescripto Logo" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
            Prescripto is your trusted healthcare companion, making it easier than ever to connect with certified doctors. From routine check-ups to specialized consultations, we ensure quality care is just a click away.
          </p>
        </div>

        {/* central section */}
        <div>
          <p className="text-xl font-semibold mb-5 text-gray-800">Company</p>
          <ul className="flex flex-col gap-2 text-gray-600 hover:[&>li]:text-gray-900 transition-colors">
            <li className="cursor-pointer">Home</li>
            <li className="cursor-pointer">About Us</li>
            <li className="cursor-pointer">Contact Us</li>
            <li className="cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* right section */}
        <div>
          <p className="text-xl font-semibold mb-5 text-gray-800">Get in Touch</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="cursor-pointer hover:text-gray-900 transition-colors">+1-212-456-7890</li>
            <li className="cursor-pointer hover:text-gray-900 transition-colors">abc@gmail.com</li>
          </ul>
        </div>
      </div>

      {/* bottom bar */}
      <div>
        <hr className="border-gray-300" />
        <p className="py-5 text-sm text-center text-gray-500">
          © 2025 Prescripto — All Rights Reserved
        </p>
      </div>
    </div>
  )
}

export default Footer

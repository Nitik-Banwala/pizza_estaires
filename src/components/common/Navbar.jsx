'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import Link from 'next/link'

const Navbar = () => {
    const NAV_LINKS = ['Pizzas', 'Tacos', 'Burger', 'Menus', 'Tex-Mex']
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <div className='fixed w-full bg-white shadow-xl py-2.5 z-50'>
                <div className='max-w-360 flex justify-between items-center mx-auto px-4'>
                    <Link href="">
                        <Image src={'/images/Group.png'} width={124} height={116} alt='logo' className='cursor-pointer' />
                    </Link>

                    {/* Desktop Nav Links */}
                    <div className='hidden lg:flex gap-10'>
                        {NAV_LINKS.map((item, index) => (
                            <div key={index}>
                                <Link href='' className='hover:text-[#FF7F00] duration-300'>{item}</Link>
                            </div>
                        ))}
                    </div>

                    {/* Desktop Actions */}
                    <div className='hidden lg:flex flex-row h-16.5 items-center gap-5.5'>
                        <button className='border flex flex-row items-center gap-2.5 rounded-[10px] px-6.5 py-3.5'>Login
                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.5845 9.66101H0.618911C0.277271 9.66101 0 9.37247 0 9.01695C0 8.66142 0.277271 8.37288 0.618911 8.37288H12.5845C12.9261 8.37288 13.2034 8.66142 13.2034 9.01695C13.2034 9.37247 12.9261 9.66101 12.5845 9.66101Z" fill="black" />
                                <path d="M9.3099 13.2034C9.15246 13.2034 8.99518 13.1416 8.87541 13.0171C8.63528 12.7688 8.63528 12.3664 8.87541 12.118L11.7196 9.17797L8.87541 6.23779C8.63528 5.98956 8.63528 5.58695 8.87541 5.33872C9.11569 5.09048 9.50501 5.09048 9.74514 5.33872L13.0237 8.72804C13.2638 8.97628 13.2638 9.37872 13.0237 9.62696L9.74514 13.0161C9.62462 13.1416 9.46734 13.2034 9.3099 13.2034Z" fill="black" />
                                <path d="M9.8498 18.3559C6.06368 18.3559 2.72114 16.0715 1.33266 12.5354C1.20623 12.215 1.3642 11.8512 1.68454 11.7244C2.00398 11.5993 2.36758 11.7553 2.49402 12.0782C3.69284 15.1312 6.58038 17.1044 9.8498 17.1044C14.2073 17.1044 17.7531 13.5483 17.7531 9.17797C17.7531 4.80768 14.2073 1.25153 9.8498 1.25153C6.58038 1.25153 3.69284 3.22478 2.49402 6.27768C2.36667 6.60065 2.00398 6.75663 1.68454 6.63151C1.3642 6.50471 1.20623 6.14095 1.33266 5.82058C2.72114 2.28445 6.06368 0 9.8498 0C14.8954 0 19.0009 4.1176 19.0009 9.17797C19.0009 14.2383 14.8954 18.3559 9.8498 18.3559Z" fill="black" />
                            </svg>
                        </button>
                        <div className='bg-[#FF7F00] group border border-[#FF7F00] hover:bg-white duration-500 w-16.5 shadow-[0px_10px_30px_0px_#84420052] h-16.5 rounded-full flex items-center justify-center'>
                            <svg width="29" height="30" viewBox="0 0 29 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2.92205 22.0272L1.23706 11.9757C0.98229 10.456 0.854918 9.69614 1.26282 9.19808C1.67074 8.70001 2.42045 8.70001 3.9199 8.70001H24.6802C26.1796 8.70001 26.9293 8.70001 27.3372 9.19808C27.745 9.69614 27.6176 10.456 27.363 11.9757L25.6779 22.0272C25.1195 25.3587 24.8402 27.0245 23.7 28.0123C22.56 29 20.9164 29 17.6295 29H10.9705C7.68354 29 6.04004 29 4.89991 28.0123C3.75978 27.0245 3.48053 25.3587 2.92205 22.0272Z" stroke="white" strokeWidth="2" className='group-hover:stroke-[#FF7F00]' />
                                <path d="M22.0016 8.7C22.0016 4.4474 18.5542 1 14.3016 1C10.049 1 6.60156 4.4474 6.60156 8.7" stroke="white" strokeWidth="2" className='group-hover:stroke-[#FF7F00]' />
                            </svg>
                            <div className='bg-white rounded-xl flex items-center absolute -mt-11 ml-12 justify-center w-9 h-8'>2</div>
                        </div>
                    </div>

                    {/* Mobile Right: Cart + Hamburger */}
                    <div className='flex lg:hidden items-center gap-4'>
                        {/* Cart icon mobile */}
                        <div className='bg-[#FF7F00] group border border-[#FF7F00] hover:bg-white duration-500 w-16.5 shadow-[0px_10px_30px_0px_#84420052] h-16.5 rounded-full flex items-center justify-center relative'>
                            <svg width="29" height="30" viewBox="0 0 29 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2.92205 22.0272L1.23706 11.9757C0.98229 10.456 0.854918 9.69614 1.26282 9.19808C1.67074 8.70001 2.42045 8.70001 3.9199 8.70001H24.6802C26.1796 8.70001 26.9293 8.70001 27.3372 9.19808C27.745 9.69614 27.6176 10.456 27.363 11.9757L25.6779 22.0272C25.1195 25.3587 24.8402 27.0245 23.7 28.0123C22.56 29 20.9164 29 17.6295 29H10.9705C7.68354 29 6.04004 29 4.89991 28.0123C3.75978 27.0245 3.48053 25.3587 2.92205 22.0272Z" stroke="white" strokeWidth="2" className='group-hover:stroke-[#FF7F00]' />
                                <path d="M22.0016 8.7C22.0016 4.4474 18.5542 1 14.3016 1C10.049 1 6.60156 4.4474 6.60156 8.7" stroke="white" strokeWidth="2" className='group-hover:stroke-[#FF7F00]' />
                            </svg>
                            <div className='bg-white rounded-xl flex items-center absolute -mt-11 ml-12 justify-center w-9 h-8'>2</div>
                        </div>

                        {/* Hamburger button */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className='flex flex-col justify-center items-center w-10 h-10 gap-1.5 focus:outline-none'
                            aria-label="Toggle menu"
                        >
                            {/* Bar 1 */}
                            <span className={`block w-7 h-0.5 bg-black rounded-full transition-all duration-300 ease-in-out
                                ${isOpen ? 'rotate-45 translate-y-2' : ''}`}
                            />
                            {/* Bar 2 */}
                            <span className={`block w-7 h-0.5 bg-black rounded-full transition-all duration-300 ease-in-out
                                ${isOpen ? 'opacity-0 scale-x-0' : ''}`}
                            />
                            {/* Bar 3 */}
                            <span className={`block w-7 h-0.5 bg-black rounded-full transition-all duration-300 ease-in-out
                                ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}
                            />
                        </button>
                    </div>
                </div>
            </div>

            {/* Backdrop */}
            <div
                onClick={() => setIsOpen(false)}
                className={`fixed inset-0 bg-black/40 z-40 lg:hidden transition-opacity duration-300
                    ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            />

            {/* Mobile Drawer — slides in from right */}
            <div className={`fixed top-0 right-0 h-full w-72 bg-white z-50 lg:hidden shadow-2xl
                transition-transform duration-300 ease-in-out
                ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {/* Drawer header */}
                <div className='flex items-center justify-between px-6 py-5 border-b'>
                    <Image src={'/images/Group.png'} width={70} height={65} alt='logo' />
                    <button
                        onClick={() => setIsOpen(false)}
                        className='w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors duration-200'
                        aria-label="Close menu"
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M1 1L15 15M15 1L1 15" stroke="black" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>

                {/* Drawer nav links */}
                <nav className='flex flex-col px-6 py-8 gap-6'>
                    {NAV_LINKS.map((item, index) => (
                        <Link
                            key={index}
                            href=''
                            onClick={() => setIsOpen(false)}
                            className='text-lg font-medium hover:text-[#FF7F00] duration-300 transition-colors'
                        >
                            {item}
                        </Link>
                    ))}
                </nav>

                {/* Drawer Login button */}
                <div className='px-6'>
                    <button className='w-full border flex flex-row items-center justify-center gap-2.5 rounded-[10px] px-6.5 py-3.5'>
                        Login
                        <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.5845 9.66101H0.618911C0.277271 9.66101 0 9.37247 0 9.01695C0 8.66142 0.277271 8.37288 0.618911 8.37288H12.5845C12.9261 8.37288 13.2034 8.66142 13.2034 9.01695C13.2034 9.37247 12.9261 9.66101 12.5845 9.66101Z" fill="black" />
                            <path d="M9.3099 13.2034C9.15246 13.2034 8.99518 13.1416 8.87541 13.0171C8.63528 12.7688 8.63528 12.3664 8.87541 12.118L11.7196 9.17797L8.87541 6.23779C8.63528 5.98956 8.63528 5.58695 8.87541 5.33872C9.11569 5.09048 9.50501 5.09048 9.74514 5.33872L13.0237 8.72804C13.2638 8.97628 13.2638 9.37872 13.0237 9.62696L9.74514 13.0161C9.62462 13.1416 9.46734 13.2034 9.3099 13.2034Z" fill="black" />
                            <path d="M9.8498 18.3559C6.06368 18.3559 2.72114 16.0715 1.33266 12.5354C1.20623 12.215 1.3642 11.8512 1.68454 11.7244C2.00398 11.5993 2.36758 11.7553 2.49402 12.0782C3.69284 15.1312 6.58038 17.1044 9.8498 17.1044C14.2073 17.1044 17.7531 13.5483 17.7531 9.17797C17.7531 4.80768 14.2073 1.25153 9.8498 1.25153C6.58038 1.25153 3.69284 3.22478 2.49402 6.27768C2.36667 6.60065 2.00398 6.75663 1.68454 6.63151C1.3642 6.50471 1.20623 6.14095 1.33266 5.82058C2.72114 2.28445 6.06368 0 9.8498 0C14.8954 0 19.0009 4.1176 19.0009 9.17797C19.0009 14.2383 14.8954 18.3559 9.8498 18.3559Z" fill="black" />
                        </svg>
                    </button>
                </div>
            </div>
        </>
    )
}

export default Navbar
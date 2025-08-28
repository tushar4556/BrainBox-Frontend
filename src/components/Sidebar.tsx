import React from 'react'
import SideBarItem from './SideBarItem'
import TwitterIcon from '../assets/TwitterIcon'
import YoutubeIcon from '../assets/YoutubeIcon'
import VaultNoteIcon from '../assets/BrainBox'
import { useNavigate } from 'react-router-dom'


export const Sidebar = () => {
  const navigate = useNavigate();
  return (
    <div className='h-screen bg-white border border-r-gray-400 w-72 fixed top-0 shadow'>
      <div className='flex justify-baseline my-4 ml-2 gap-2'>
        <VaultNoteIcon  size='lg' />
        <p className='text-2xl text-gray-600 font-medium' onClick={() => navigate('/')}>BrainBox</p>
      </div >
      <div className='my-4'>
      <SideBarItem label='Twitter' icon={<TwitterIcon size='md'/>} onClick={() => navigate('/tweets')} />
      <SideBarItem label='Youtube' icon={<YoutubeIcon size='md'/>} onClick={() => navigate('/youtube')} />
      </div>
    </div>
  )
}


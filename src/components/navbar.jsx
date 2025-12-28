import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-neutral-primary fixed w-full z-20 top-0 start-0 border-b border-default">
      <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
        <a href="https://flowbite.com/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img src="https://flowbite.com/docs/images/logo.svg" className="h-7" alt="Flowbite Logo" />
          <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">Flowbite</span>
        </a>
        <div className="flex items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          <button
            type="button"
            className="flex text-sm bg-neutral-primary rounded-full md:me-0 focus:ring-4 focus:ring-neutral-tertiary"
            id="user-menu-button"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="sr-only">Open user menu</span>
            <img className="w-8 h-8 rounded-full" src="https://flowbite.com/docs/images/people/profile-picture-5.jpg" alt="user photo" />
          </button>
          
          {/* Dropdown menu */}
          {isOpen && (
            <div className="absolute top-12 z-50 bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44" id="user-dropdown">
              <div className="px-4 py-3 text-sm border-b border-default">
                <span className="block text-heading font-medium">Joseph McFall</span>
                <span className="block text-body truncate">name@flowbite.com</span>
              </div>
              <ul className="p-2 text-sm text-body font-medium">
                <li><a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Dashboard</a></li>
                <li><a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Settings</a></li>
                <li><a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Sign out</a></li>
              </ul>
            </div>
          )}
        </div>
        
        <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-user">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-neutral-primary">
            <li><a href="#" className="block py-2 px-3 text-heading rounded md:p-0">Home</a></li>
            <li><a href="#" className="block py-2 px-3 text-heading rounded md:p-0">About</a></li>
            <li><a href="#" className="block py-2 px-3 text-heading rounded md:p-0">Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
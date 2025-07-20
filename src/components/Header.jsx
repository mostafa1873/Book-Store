
import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle, DarkThemeToggle } from "flowbite-react";
import { FaBookOpen } from "react-icons/fa";
import Link from "next/link";

function Header() {
  return (

    <Navbar >
      <NavbarBrand href="/">
        <span className="self-center whitespace-nowrap text-2xl font-bold dark:text-white">Book <span className="text-orange-400">Store</span></span>
      </NavbarBrand>
      <div className="flex md:order-2">
        <DarkThemeToggle />
        <NavbarToggle />
      </div>
      <NavbarCollapse>
        <NavbarLink href="/" active>
          Home
        </NavbarLink>
        <NavbarLink href="/about">About</NavbarLink>
        <NavbarLink href="/services">Services</NavbarLink>
        <NavbarLink href="/pricing">Pricing</NavbarLink>
        <NavbarLink href="/contact">Contact</NavbarLink>
      </NavbarCollapse>
    </Navbar>

  )
}

export default Header




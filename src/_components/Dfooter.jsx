
import { Footer, FooterCopyright, FooterLink, FooterLinkGroup } from "flowbite-react";

function Dfooter() {
    return (
        
            <Footer container className="rounded-none">
                <FooterCopyright href="#" by="Book Store" year={2025} />
                <FooterLinkGroup>
                    <FooterLink href="#">About</FooterLink>
                    <FooterLink href="#">Privacy Policy</FooterLink>
                    <FooterLink href="#">Licensing</FooterLink>
                    <FooterLink href="#">Contact</FooterLink>
                </FooterLinkGroup>
            </Footer>
    )
}

export default Dfooter






import { FooterStyle, LinkStyle } from "./Footer.styled";

const Footer = () => {
    return (
        <FooterStyle>
            <p>by </p>
            <LinkStyle href="https://github.com/munhugues/" target="_blank">
                Hugues MUNEZERO
            </LinkStyle>
        </FooterStyle>
    )
};

export default Footer;